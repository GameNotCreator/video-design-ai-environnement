# v3 = original language, fr / es = translated versions. Every version of a clip is a different person.
BLACK=dict(gain=.48,gam=1.05,C=3,hue=60);COPPER=dict(gain=1.12,gam=.86,C=40,hue=50);BLONDE=dict(gain=1.08,gam=.58,C=33,hue=60);HONEY=dict(gain=1.10,gam=.70,C=30,hue=57);COPPER2=dict(gain=1.45,gam=.80,C=44,hue=53);WARMB=dict(gain=1.25,gam=.72,C=30,hue=50);DARKB=dict(gain=.66,gam=1.,C=9,hue=62)
FAIR=dict(mul=(1.05,1.0,.98),spec=.05,sat=.92);TAN=dict(mul=(.84,.74,.64),spec=.2,sat=1.03);OLIVE=dict(mul=(.76,.70,.56),spec=.25);BROWN=dict(mul=(.60,.48,.40),spec=.3,sat=1.02);DEEP=dict(mul=(.44,.33,.27),spec=.34,sat=1.)
TORT=(.20,.11,.06);INK=(.09,.08,.08);GOLD=(.62,.47,.22);CLEAR=(.72,.69,.64)
g=lambda kind,c,w=.03,**k:dict(kind=kind,w=w,c=c,**k)
LOOK={
'153':{'v3':dict(hair=BLACK,skin=TAN,eye=(.55,8,14),cloth=(32,2,-24,1.1),shape=dict(jaw=.09,nose=.10,lips=.10,brow=-.02),glasses=g('square',INK,.034)),
       'es':dict(hair=COPPER,skin=FAIR,eye=(.95,-6,6),cloth=(42,-22,12,1.1),shape=dict(jaw=-.08,eyes=.10,chin=.03,nose=-.10),freckles=.8)},
'154':{'v3':dict(hair=BLONDE,skin=FAIR,eye=(1.35,-4,-14),cloth=(56,-5,-14,1.1),shape=dict(jaw=-.07,eyes=.10,nose=-.12,chin=.02)),
       'es':dict(hair=BLACK,skin=BROWN,eye=(.7,8,12),cloth=(57,8,36,1.1),shape=dict(jaw=.08,lips=.14,nose=.14),glasses=g('round',GOLD,.017,shine=2.2))},
'155':{'v3':dict(hair=BLACK,skin=BROWN,eye=(.7,8,12),cloth=(32,-9,15,1.4),shape=dict(jaw=.08,nose=.14,lips=.14,brow=.02),beard=dict(k=.84,c=(.05,.035,.03))),
       'fr':dict(hair=HONEY,skin=FAIR,eye=(1.3,-4,-12),cloth=(28,21,7,1.4),shape=dict(jaw=-.08,chin=.03,eyes=.07,nose=-.10),glasses=g('square',INK,.036)),
       'es':dict(hair=DARKB,skin=OLIVE,eye=(.8,6,16),cloth=(70,0,8,1.2),shape=dict(jaw=.06,brow=.03,nose=.06),beard=dict(k=.62,c=(.13,.08,.05)))},
'156':{'v3':dict(hair=BLACK,skin=BROWN,eye=(.72,9,14),cloth=(38,-16,8,1.15),shape=dict(jaw=.08,lips=.12,nose=.12),glasses=g('round',INK,.028)),
       'fr':dict(hair=COPPER,skin=FAIR,eye=(.95,-7,8),cloth=(30,6,-22,1.15),shape=dict(jaw=-.08,eyes=.10,chin=.03,nose=-.10),freckles=.75)},
'157':{'v3':dict(hair=HONEY,skin=FAIR,eye=(1.3,-5,-12),cloth=(40,-6,-12,1.6),shape=dict(jaw=-.08,chin=.03,nose=-.10,eyes=.08),glasses=g('round',TORT,.028)),
       'fr':dict(hair=BLACK,skin=BROWN,eye=(.7,8,12),cloth=(60,3,15,1.6),shape=dict(jaw=.08,nose=.13,lips=.12),beard=dict(k=.84,c=(.05,.035,.03)))},
'158':{'v3':dict(hair=COPPER2,skin=dict(mul=(1.22,1.24,1.30),spec=.05,sat=.86),eye=(1.3,-8,4),cloth=(29,-13,9,1.5),shape=dict(jaw=-.07,nose=-.12,eyes=.07),freckles=.7),
       'fr':dict(hair=BLACK,skin=dict(mul=(.68,.56,.50),spec=.34),eye=(.8,8,12),cloth=(46,14,-13,1.6),shape=dict(jaw=.07,lips=.12,nose=.12),glasses=g('cat',TORT,.034))},
'159':{'v3':dict(hair=WARMB,skin=dict(mul=(1.20,1.22,1.26),spec=.05,sat=.88),eye=(1.35,-6,-8),cloth=(23,3,-19,1.1),shape=dict(jaw=-.07,nose=-.10,eyes=.08),glasses=g('round',GOLD,.017,shine=2.2)),
       'fr':dict(hair=BLACK,skin=dict(mul=(.66,.54,.48),spec=.34),eye=(.8,8,12),cloth=(42,20,21,1.1),shape=dict(jaw=.08,lips=.13,nose=.13)),
       'es':dict(hair=COPPER2,skin=dict(mul=(1.14,1.14,1.16),spec=.05,sat=.92),eye=(1.1,-8,6),cloth=(33,-15,-1,1.1),shape=dict(jaw=-.06,chin=.03,eyes=.09),freckles=.75)}}
