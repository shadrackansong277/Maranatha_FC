export const players = [
  { id:1,  num:9,  first:'Kwame',    last:'Asante',     pos:'fw', age:22, goals:12, assists:4,  tackles:8,  passes:342, rating:8.6, status:'Fit',        squad:'Senior', foot:'Right', dob:'2002-03-14', phone:'0244111222', ephone:'0244000001', ename:'Kofi Asante',     blood:'O+',  nation:'Ghanaian', addr:'12 Accra Road, Koforidua',   medNotes:'None', apps:20 },
  { id:2,  num:8,  first:'Elikem',   last:'Mensah',     pos:'mf', age:24, goals:7,  assists:9,  tackles:31, passes:621, rating:8.1, status:'Fit',        squad:'Senior', foot:'Both',  dob:'2000-07-22', phone:'0244333444', ephone:'0244000002', ename:'Abena Mensah',    blood:'A+',  nation:'Ghanaian', addr:'5 Nkrumah Ave, Accra',       medNotes:'Mild asthma - inhaler on bench', apps:22 },
  { id:3,  num:5,  first:'Bright',   last:'Ofori',      pos:'df', age:27, goals:3,  assists:1,  tackles:54, passes:489, rating:8.4, status:'Fit',        squad:'Senior', foot:'Right', dob:'1997-11-05', phone:'0244555666', ephone:'0244000003', ename:'Ama Ofori',       blood:'B+',  nation:'Ghanaian', addr:'8 Cape Coast Rd, Tema',      medNotes:'None', apps:22 },
  { id:4,  num:14, first:'Justice',  last:'Tetteh',     pos:'mf', age:21, goals:5,  assists:6,  tackles:28, passes:501, rating:7.8, status:'Fit',        squad:'Senior', foot:'Right', dob:'2003-05-18', phone:'0244777888', ephone:'0244000004', ename:'Joseph Tetteh',   blood:'AB+', nation:'Ghanaian', addr:'3 Liberation Rd, Accra',     medNotes:'None', apps:19 },
  { id:5,  num:11, first:'Amos',     last:'Darko',      pos:'fw', age:23, goals:6,  assists:3,  tackles:6,  passes:198, rating:7.4, status:'Fit',        squad:'Senior', foot:'Left',  dob:'2001-09-30', phone:'0244999000', ephone:'0244000005', ename:'Mary Darko',      blood:'O-',  nation:'Ghanaian', addr:'22 Ring Road, Kumasi',       medNotes:'None', apps:18 },
  { id:6,  num:1,  first:'Samuel',   last:'Boateng',    pos:'gk', age:28, goals:0,  assists:0,  tackles:4,  passes:310, rating:7.9, status:'Fit',        squad:'Senior', foot:'Right', dob:'1996-01-10', phone:'0245111222', ephone:'0244000006', ename:'Ruth Boateng',    blood:'A-',  nation:'Ghanaian', addr:'1 Volta St, Koforidua',      medNotes:'None', apps:22 },
  { id:7,  num:4,  first:'Daniel',   last:'Owusu',      pos:'df', age:25, goals:1,  assists:2,  tackles:38, passes:400, rating:7.2, status:'Recovering', squad:'Senior', foot:'Right', dob:'1999-04-25', phone:'0245333444', ephone:'0244000007', ename:'Efua Owusu',      blood:'B-',  nation:'Ghanaian', addr:'17 High St, Accra',          medNotes:'Recovering from hamstring strain - avoid heavy sprinting', apps:15 },
  { id:8,  num:7,  first:'Francis',  last:'Acheampong', pos:'mf', age:20, goals:3,  assists:4,  tackles:22, passes:390, rating:7.0, status:'Fit',        squad:'Senior', foot:'Right', dob:'2004-08-12', phone:'0245555666', ephone:'0244000008', ename:'Grace Acheampong',blood:'O+',  nation:'Ghanaian', addr:'6 Osei Bonsu Rd, Kumasi',   medNotes:'None', apps:17 },
  { id:9,  num:6,  first:'Kofi',     last:'Sarpong',    pos:'df', age:26, goals:0,  assists:1,  tackles:41, passes:360, rating:7.5, status:'Injured',    squad:'Senior', foot:'Left',  dob:'1998-12-03', phone:'0245777888', ephone:'0244000009', ename:'Akua Sarpong',    blood:'A+',  nation:'Ghanaian', addr:'9 Airport Rd, Accra',        medNotes:'Left ankle ligament tear — estimated 4 weeks recovery', apps:12 },
  { id:10, num:10, first:'Emmanuel', last:'Asare',      pos:'fw', age:19, goals:4,  assists:2,  tackles:5,  passes:155, rating:6.9, status:'Fit',        squad:'Youth',  foot:'Right', dob:'2005-06-20', phone:'0245999000', ephone:'0244000010', ename:'Ben Asare',       blood:'O+',  nation:'Ghanaian', addr:'14 Youth Village, Koforidua',medNotes:'None', apps:14 },
  { id:11, num:2,  first:'Prince',   last:'Amoah',      pos:'df', age:22, goals:0,  assists:0,  tackles:29, passes:280, rating:6.8, status:'Fit',        squad:'Senior', foot:'Right', dob:'2002-02-14', phone:'0246111222', ephone:'0244000011', ename:'Nana Amoah',      blood:'B+',  nation:'Ghanaian', addr:'33 Asafo St, Kumasi',        medNotes:'None', apps:13 },
  { id:12, num:3,  first:'Isaac',    last:'Appiah',     pos:'df', age:24, goals:1,  assists:1,  tackles:33, passes:310, rating:7.1, status:'Fit',        squad:'Senior', foot:'Right', dob:'2000-10-08', phone:'0246333444', ephone:'0244000012', ename:'Adwoa Appiah',    blood:'AB-', nation:'Ghanaian', addr:'2 Nana Brotwie Ave, Accra',  medNotes:'None', apps:16 },
];

export const matches = [
  { id:1, date:'2025-01-18', comp:'GFA Premier League', home:'Maranatha FC', away:'Volta Stars FC', hg:3, ag:1, venue:'Home', scorers:[{pid:1,goals:2},{pid:5,goals:1}], assists:[{pid:2,assists:2},{pid:4,assists:1}] },
  { id:2, date:'2025-01-12', comp:'GFA Premier League', home:'Kotoku Royals',  away:'Maranatha FC',  hg:1, ag:1, venue:'Away', scorers:[{pid:4,goals:1}],             assists:[{pid:2,assists:1}] },
  { id:3, date:'2025-01-05', comp:'GFA Cup',            home:'Maranatha FC',  away:'Accra Lions',   hg:2, ag:0, venue:'Home', scorers:[{pid:1,goals:1},{pid:8,goals:1}], assists:[{pid:2,assists:1},{pid:7,assists:1}] },
  { id:4, date:'2024-12-21', comp:'GFA Premier League', home:'Cape Rovers',   away:'Maranatha FC',  hg:2, ag:4, venue:'Away', scorers:[{pid:1,goals:2},{pid:5,goals:1},{pid:4,goals:1}], assists:[{pid:2,assists:2},{pid:8,assists:1},{pid:3,assists:1}] },
  { id:5, date:'2024-12-14', comp:'GFA Premier League', home:'Maranatha FC',  away:'North Stars',   hg:0, ag:1, venue:'Home', scorers:[], assists:[] },
  { id:6, date:'2024-12-07', comp:'GFA Premier League', home:'Asante United', away:'Maranatha FC',  hg:1, ag:2, venue:'Away', scorers:[{pid:5,goals:1},{pid:10,goals:1}], assists:[{pid:2,assists:1},{pid:4,assists:1}] },
];

export const upcoming = [
  { id:7, date:'2025-02-02', comp:'GFA Premier League', home:'Maranatha FC', away:'Cape Rovers',  venue:'Home', kickoff:'15:00', stadium:'Koforidua Sports Stadium' },
  { id:8, date:'2025-02-09', comp:'GFA Cup',            home:'North Stars',  away:'Maranatha FC', venue:'Away', kickoff:'16:00', stadium:'Tamale City Stadium' },
  { id:9, date:'2025-02-16', comp:'GFA Premier League', home:'Maranatha FC', away:'Kotoku Royals',venue:'Home', kickoff:'15:00', stadium:'Koforidua Sports Stadium' },
];

export const skillsData = {
  1: { Speed:92, Shooting:88, Passing:72, Dribbling:85, Defending:38, Stamina:80, Leadership:74 },
  2: { Speed:74, Shooting:62, Passing:91, Dribbling:78, Defending:71, Stamina:88, Leadership:82 },
  3: { Speed:68, Shooting:52, Passing:76, Dribbling:58, Defending:90, Stamina:84, Leadership:70 },
  4: { Speed:80, Shooting:70, Passing:85, Dribbling:78, Defending:64, Stamina:82, Leadership:65 },
  5: { Speed:88, Shooting:80, Passing:65, Dribbling:82, Defending:40, Stamina:76, Leadership:58 },
  6: { Speed:55, Shooting:40, Passing:70, Dribbling:44, Defending:85, Stamina:78, Leadership:80 },
};

export const feedbackData = {
  1: [
    { coach:'Coach Mensah', date:'Jan 14, 2025', rating:9, text:'Outstanding finishing vs Volta Stars. Two clinical finishes. Needs to hold the ball better when pressed from behind — loses possession 40% of the time under pressure.' },
    { coach:'Coach Mensah', date:'Jan 7, 2025',  rating:8, text:'Excellent movement in the box. Work rate off the ball improved significantly this week. Continue building that second-press habit.' },
    { coach:'Coach Asiedu', date:'Dec 28, 2024', rating:8, text:'Clinical in front of goal. First touch needs sharpening but showing real potential for national team consideration.' },
  ],
  2: [
    { coach:'Coach Mensah', date:'Jan 14, 2025', rating:8, text:'Vision and passing range excellent — completed 47 of 51 passes. Should be shooting more from outside the box. Too conservative in the final third.' },
    { coach:'Coach Mensah', date:'Jan 7, 2025',  rating:9, text:'Set pieces very consistent. Keep pushing the tempo in midfield — great natural leader on the pitch.' },
  ],
  3: [
    { coach:'Coach Asiedu', date:'Jan 14, 2025', rating:8, text:'Commanding in the air — won 8 of 10 aerial duels. Communication with the goalkeeper needs deliberate work before next match.' },
    { coach:'Coach Asiedu', date:'Jan 7, 2025',  rating:9, text:'Solid defensive line that held against pacey forwards all game. Best defensive display this season.' },
  ],
  4: [
    { coach:'Coach Mensah', date:'Jan 14, 2025', rating:8, text:'Excellent engine — ran 11.2km in 90 minutes. Decision-making in the final third improving week on week.' },
    { coach:'Coach Mensah', date:'Jan 7, 2025',  rating:7, text:'Good pressing triggers. Should track runners better from opposition set pieces — gave away 2 chances that way.' },
  ],
};

export const monthlyData = {
  labels: ['Aug','Sep','Oct','Nov','Dec','Jan'],
  goals:   [5, 7, 4, 8, 6, 9],
  assists: [3, 5, 2, 6, 4, 7],
  conceded:[2, 3, 4, 2, 3, 1],
};

export const standingsData = [
  { pos:1, team:'Maranatha FC',   p:18, w:13, d:2, l:3, gf:41, ga:17, pts:41, form:['W','W','D','W','W'] },
  { pos:2, team:'Asante United',  p:18, w:12, d:3, l:3, gf:37, ga:20, pts:39, form:['W','L','W','W','D'] },
  { pos:3, team:'Cape Rovers',    p:18, w:11, d:2, l:5, gf:33, ga:24, pts:35, form:['W','W','L','D','W'] },
  { pos:4, team:'Volta Stars FC', p:18, w:9,  d:4, l:5, gf:28, ga:22, pts:31, form:['D','W','W','L','D'] },
  { pos:5, team:'Kotoku Royals',  p:18, w:7,  d:5, l:6, gf:26, ga:28, pts:26, form:['L','D','W','L','W'] },
  { pos:6, team:'Accra Lions',    p:18, w:6,  d:3, l:9, gf:21, ga:34, pts:21, form:['L','L','D','W','L'] },
];
