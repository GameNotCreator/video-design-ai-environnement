"""Tests synthétiques du bilan TikTok, sans lire le journal du studio."""
import csv
from datetime import date, timedelta
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from music_report import FIELDS, load, report

START = date(2026, 12, 26)


def entry(offset, **changes):
    row = dict(date=(START + timedelta(days=offset)).isoformat(), compte='Welockin2',
               slideshow=f'C{offset + 100:03d} v1', chanson='non vérifié', artiste='',
               ambiance='calme', mode='auto', vues_j7='125', mediane_compte='100', rapport='')
    row.update(changes)
    return row


class MusicReportTests(unittest.TestCase):
    def run_report(self, rows, offset=40):
        with TemporaryDirectory() as directory:
            path = Path(directory) / 'test.csv'
            with path.open('w', newline='', encoding='utf-8') as stream:
                writer = csv.DictWriter(stream, fieldnames=FIELDS)
                writer.writeheader()
                writer.writerows(rows)
            before = path.read_bytes()
            text = report(load(path), START + timedelta(days=offset))
            self.assertEqual(path.read_bytes(), before)
            return text

    def test_cutoff_and_fifth_slot(self):
        rows = [entry(i) for i in range(5)]
        text = self.run_report(rows, 3)
        self.assertIn('4 entrées · prochain essai au rang 5', text)
        self.assertIn('auto 0', text)
        self.assertNotIn('renforcer', self.run_report(rows, 8))
        self.assertIn('renforcer calme', self.run_report(rows, 9))

    def test_consecutive_and_missing(self):
        rows = [entry(i, vues_j7='0') for i in range(3)]
        self.assertIn('arrêter calme', self.run_report(rows))
        rows[1]['vues_j7'] = ''
        self.assertNotIn('arrêter calme', self.run_report(rows))
        self.assertIn('auto 2', self.run_report(rows))
        self.assertNotIn('renforcer', self.run_report([entry(i, ambiance='non vérifié') for i in range(3)]))

    def test_rotation_boundaries(self):
        song = dict(chanson='Piste de test', artiste='Exemple')
        rows = [entry(i, **song) for i in (0, 6, 13)]
        rows.append(entry(13, compte='Welockin', chanson='PISTE de test', artiste='exemple'))
        text = self.run_report(rows[::-1], 13)
        self.assertEqual(text.count('Répétition'), 2)
        self.assertEqual(text.count('Rotation'), 2)
        self.assertNotIn('Répétition', self.run_report([entry(i) for i in (0, 1)]))

    def test_comparison_by_median(self):
        rows = [entry(i, mode='auto' if i < 10 else 'choisie') for i in range(20)]
        self.assertIn('Comparaison en attente', self.run_report(rows[:-1]))
        rows[11]['vues_j7'] = '10000'
        self.assertIn('Rester en auto', self.run_report(rows))
        for row in rows[10:]:
            row['vues_j7'] = '150'
        self.assertIn('Conserver la sélection', self.run_report(rows))

    def test_original_sound_without_artist(self):
        text = self.run_report([entry(0, chanson='original sound', artiste='non vérifié')])
        self.assertIn('Sans musique', text)
        self.assertIn('auto 0', text)

    def test_validation(self):
        for bad in (entry(0, compte='Welockin4'), entry(0, rapport='9.52'), entry(0, rapport='NaN'),
                    entry(0, mode='manuel'), entry(0, slideshow='C099'), entry(0, vues_j7='-1')):
            with self.assertRaises(ValueError):
                self.run_report([bad])
        with self.assertRaises(ValueError):
            self.run_report([entry(0), entry(0)])
        self.assertIn('auto 0', self.run_report([entry(0, mediane_compte='0')]))


if __name__ == '__main__':
    unittest.main()
