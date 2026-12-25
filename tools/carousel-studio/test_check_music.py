"""Tests sans écriture et sans connexion Metricool."""
from datetime import date
import unittest

from check_music import check, protected


DAY = date(2026, 12, 26)


def info(**changes):
    post = dict(id=1, autoPublish=True, draft=False,
                publicationDate=dict(dateTime='2026-12-26T18:00:00', timezone='Europe/Zurich'),
                media=['1.jpg', '2.jpeg', '3.jpg'],
                providers=[dict(network='instagram', status='PENDING'),
                           dict(network='tiktok', status='PENDING')],
                tiktokData=dict(autoAddMusic=True))
    post.update(changes)
    return post


class MusicGuardTests(unittest.TestCase):
    def test_pre_and_post(self):
        check(info(), DAY)
        check(info(), DAY, expected_id=1)
        for field in ({}, None, {'autoAddMusic': False}, {'autoAddMusic': 'true'}, {'autoAddMusic': 1}):
            with self.assertRaisesRegex(ValueError, 'autoAddMusic'):
                check(info(tiktokData=field), DAY, expected_id=1)

    def test_preserve_slots(self):
        for d in range(25, 31):
            self.assertEqual(protected(8360223, date(2026, 12, d)), 26 <= d <= 29)
            self.assertFalse(protected(8650494, date(2026, 12, d)))

    def test_mismatches(self):
        for post in (info(draft=True), info(autoPublish=False), info(id=2),
                     info(providers=[dict(network='instagram')]), info(media=['video.mp4']),
                     info(providers=[dict(network='tiktok', status='PUBLISHED')]),
                     info(publicationDate=dict(dateTime='2026-12-26T18:00:00', timezone='UTC'))):
            with self.assertRaises(ValueError):
                check(post, DAY, expected_id=1)


if __name__ == '__main__':
    unittest.main()
