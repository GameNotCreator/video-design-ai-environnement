// Single source of truth. Times (s) measured on the client's take (speech recognition with word times).
export const FPS=30, DUR=43;
export const CAPS=[ // [start, end, text]
[.08,.88,'doctors have a'],[.88,1.28,'new name for'],[1.28,2.32,'what doomscrolling'],[2.32,2.80,'does to you'],[2.80,3.28,"and it's called"],[3.28,4.32,'popcorn brain'],
[4.32,5.20,'where your brain gets'],[5.20,5.76,'so used to'],[5.76,5.92,'the'],[5.92,7.04,'instant stimulation from'],[7.04,7.58,'scrolling'],
[7.58,8.32,'that real life'],[8.32,8.96,'starts to feel'],[8.96,10.2,'slow and boring'],[10.2,11.36,'everyday life becomes'],[11.36,13.08,'depressing and\nunstimulating'],
[13.08,13.68,'so you grab'],[13.68,14.16,'your phone to'],[14.16,15.02,'swipe again'],[15.02,15.52,"but that's why"],[15.52,16.24,"you can't focus"],[16.24,17.2,'in school and work'],
[17.2,17.68,"that's why you"],[17.68,18.32,"can't read any"],[18.32,18.96,'pages from a'],[18.96,19.68,'book anymore'],[19.68,20.78,'and unfortunately'],[20.78,22.08,'willpower alone'],[22.08,22.86,'will not work'],
[22.86,23.76,'deleting the apps'],[23.76,24.40,'will not fix it'],[24.40,24.72,'when you just'],[24.72,25.54,'download it again'],[25.54,26.33,"that's exactly why"],[26.33,26.96,'we designed this'],[26.96,28.19,'app WeLockIn'],
[28.19,29.27,'so you set a timer'],[29.27,30.25,'and select which app'],[30.25,31.17,'you want to block'],[31.17,31.77,'and whatever you'],[31.77,32.81,'block on your phone'],[32.81,33.37,'can also be'],[33.37,34.59,'blocked on your laptop'],
[34.59,35.13,'and when you try'],[35.13,36.11,'to doomscroll'],[36.11,36.81,"it simply won't"],[36.81,37.33,'let you'],[37.33,37.77,'you get to'],[37.77,38.25,'keep all of'],[38.25,38.87,'your apps'],[38.87,39.37,'but you quit'],[39.37,40.21,'rotting your brain'],
[40.21,40.85,'so go download'],[40.85,41.63,'WeLockIn'],[41.63,42.55,'off the App Store'],[42.55,43.07,'right now']];
export const CARDS=[ // behind the head
{id:'hook',a:0,b:4.32},{id:'stim',a:4.32,b:7.58},{id:'slow',a:7.58,b:10.2},{id:'fog',a:10.2,b:13.08},{id:'grab',a:13.08,b:15.02},{id:'focus',a:15.02,b:17.2},{id:'book',a:17.2,b:19.68},
{id:'will',a:19.68,b:22.86},{id:'del',a:22.86,b:24.40},{id:'again',a:24.40,b:25.54},{id:'store',a:26.96,b:28.19},{id:'fez',a:38.87,b:40.21},{id:'store',a:40.21,b:99}];
export const INS=[{id:'pick',a:28.19,b:31.17},{id:'both',a:31.17,b:34.59},{id:'hand',a:34.59,b:37.33},{id:'keep',a:37.33,b:38.87}];
export const T={minutes:28.87,slide:29.33,ticks:[29.59,29.87,30.17,30.49],start:30.81,lockPhone:32.35,lockLap:33.63,feedLock:36.19,swipes:[34.99,35.37,35.77],del:23.50,ring:24.62,badge:41.67,open:42.55};
