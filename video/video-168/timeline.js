// Single source of truth. Times (s) measured on the client's take (speech recognition with word times).
export const FPS=30, DUR=42.4;
export const CAPS=[ // [start, end, text]
[.08,.88,'doctors have a'],[.88,1.28,'new name for'],[1.28,2.32,'what doomscrolling'],[2.32,2.80,'does to you'],[2.80,3.28,"and it's called"],[3.28,4.32,'popcorn brain'],
[4.32,5.20,'where your brain gets'],[5.20,5.76,'so used to'],[5.76,5.92,'the'],[5.92,7.04,'instant stimulation from'],[7.04,7.58,'scrolling'],
[7.58,8.32,'that real life'],[8.32,8.96,'starts to feel'],[8.96,10.2,'slow and boring'],[10.2,11.36,'everyday life becomes'],[11.36,13.08,'depressing and\nunstimulating'],
[13.08,13.68,'so you grab'],[13.68,14.16,'your phone to'],[14.16,15.02,'swipe again'],[15.02,15.52,"but that's why"],[15.52,16.24,"you can't focus"],[16.24,17.2,'in school and work'],
[17.2,17.68,"that's why you"],[17.68,18.32,"can't read any"],[18.32,18.96,'pages from a'],[18.96,19.68,'book anymore'],[19.68,20.78,'and unfortunately'],[20.78,22.08,'willpower alone'],[22.08,22.86,'will not work'],
[22.86,23.76,'deleting the apps'],[23.76,24.40,'will not fix it'],[24.40,24.72,'when you just'],[24.72,25.46,'download it again'],[25.46,26.08,"that's exactly why"],[26.08,26.60,'we designed this'],[26.60,27.62,'app WeLockIn'],
[27.62,28.70,'so you set a timer'],[28.70,29.68,'and select which app'],[29.68,30.60,'you want to block'],[30.60,31.20,'and whatever you'],[31.20,32.24,'block on your phone'],[32.24,32.80,'can also be'],[32.80,34.02,'blocked on your laptop'],
[34.02,34.56,'and when you try'],[34.56,35.54,'to doomscroll'],[35.54,36.24,"it simply won't"],[36.24,36.76,'let you'],[36.76,37.20,'you get to'],[37.20,37.68,'keep all of'],[37.68,38.30,'your apps'],[38.30,38.80,'but you quit'],[38.80,39.64,'rotting your brain'],
[39.64,40.28,'so go download'],[40.28,41.06,'WeLockIn'],[41.06,41.98,'off the App Store'],[41.98,42.5,'right now']];
export const CARDS=[ // behind the head
{id:'hook',a:0,b:4.32},{id:'stim',a:4.32,b:7.58},{id:'slow',a:7.58,b:10.2},{id:'fog',a:10.2,b:13.08},{id:'grab',a:13.08,b:15.02},{id:'focus',a:15.02,b:17.2},{id:'book',a:17.2,b:19.68},
{id:'will',a:19.68,b:22.86},{id:'del',a:22.86,b:24.40},{id:'again',a:24.40,b:25.46},{id:'store',a:26.60,b:27.62},{id:'fez',a:38.30,b:39.64},{id:'store',a:39.64,b:99}];
export const INS=[{id:'pick',a:27.62,b:30.60},{id:'both',a:30.60,b:34.02},{id:'hand',a:34.02,b:36.76},{id:'keep',a:36.76,b:38.30}];
export const T={minutes:28.30,slide:28.76,ticks:[29.02,29.30,29.60,29.92],start:30.24,lockPhone:31.78,lockLap:33.06,feedLock:35.62,swipes:[34.42,34.80,35.20],del:23.50,ring:24.62,badge:41.10,open:41.98};
