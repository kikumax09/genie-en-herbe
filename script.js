// ============================================================
// DONNÉES — Génie en Herbe 2026 (Corrigé & Classement parfait)
// ============================================================

const CLASSES = [
    { id: '1sa',  name: '1ère Scientifique A',           played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '1sb',  name: '1ère Scientifique B',           played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '1cga', name: '1ère Commerciale et Gestion A', played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '1cgb', name: '1ère Commerciale et Gestion B', played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '1lit', name: '1ère Littéraire',               played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '2sa',  name: '2ème Scientifique A',           played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '2sb',  name: '2ème Scientifique B',           played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '2cg',  name: '2ème Commerciale et Gestion',   played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '2lit', name: '2ème Littéraire',               played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '3sa',  name: '3ème Scientifique A',           played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '3sb',  name: '3ème Scientifique B',           played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '3cg',  name: '3ème Commerciale et Gestion',   played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
    { id: '3lit', name: '3ème Littéraire',               played: 0, won: 0, draw: 0, lost: 0, pf: 0, pa: 0 },
];

// Chaque entrée = [nom, points cumulés, nombre de MVP]
const PLAYERS_BY_CLASS = {
    '1sa':  [
        ['Triomphe', 14, 0],
        ['Noé', 14, 0],
        ['Exaucé', 2, 0],
        ['Franck', 25, 1],
        ['Jonathan', 0, 0],
        ['Joé', 3, 0]
    ],
    '1sb':  [
        ['Aubain', 8, 0],
        ['Joseph', 8, 0],
        ['Keveen', 8, 0],
        ['Hervé', 7, 0],
        ['Zénon', 0, 0]
    ],
    '1cga': [],
    '1cgb': [],
    '1lit': [
        ['Seigneur', 41, 3],
        ['Marie-France', 4, 0],
        ['Bénédicte', 0, 0],
        ['Gloire', 23, 0],
        ['Joao', 4, 0],
        ['François', 9, 0],
        ['Yavann', 3, 0],
        ['Benny', 1, 0]
    ],
    '2sa':  [
        ['Elie', 5, 0],
        ['Damien', 11, 0],
        ['Ariana', 4, 0],
        ['Michaella', 12, 0],
        ['Emmanuel', 10, 1],
        ['Glad', 5, 0]
    ],
    '2sb':  [
        ['Karol', 3, 0],
        ['Christ-Vie', 6, 0],
        ['Mango', 24, 1],
        ['Michael', 6, 0],
        ['Joseph', 11, 0],
        ['Raphaël', 11, 1],
        ['Audry', 4, 0]
    ],
    '2cg':  [
        ['Gaëtan', 6, 0],
        ['Elie', 7, 0],
        ['Aurélien', 7, 0],
        ['Bruno', 6, 0]
    ],
    '2lit': [
        ['Landry', 1, 0],
        ['Raphaël', 20, 1],
        ['Marlène', 9, 1],
        ['Keren', 0, 0],
        ['Damien', 2, 0]
    ],
    '3sa':  [
        ['Jérome', 25, 1],
        ['Chrispin', 12, 0],
        ['Jojo', 5, 0],
        ['Bertrand', 13, 0],
        ['Gaël', 1, 0]
    ],
    '3sb':  [
        ['Hervé', 48, 2],
        ['Emma-Gaël', 36, 1],
        ['Daniel', 10, 0],
        ['Russel', 1, 0],
        ['Gradi', 6, 0],
        ['Don-Béni', 5, 0],
        ['Pierre-Noel', 0, 0]
    ],
    '3cg':  [
        ['Luc', 41, 2],
        ['Paterne', 28, 0],
        ['David Ipoto', 32, 2],
        ['KJ', 4, 0],
        ['David Barhinji', 0, 0],
        ['Elie', 2, 0],
        ['Daniel', 6, 0]
    ],
    '3lit': [
        ['Aksanti', 2, 0],
        ['Elie', 18, 1],
        ['David Irenge', 3, 0],
        ['David Kamole', 0, 0],
        ['Merveille', 2, 0]
    ],
};

// Aplatir les joueurs avec un id unique
const PLAYERS = [];
for (const [classId, list] of Object.entries(PLAYERS_BY_CLASS)) {
    list.forEach(([name, points, mvps], i) => {
        PLAYERS.push({ id: `${classId}-${i + 1}`, name, classId, points, mvps });
    });
}

const MATCHES = [
    {
        id: 'm01', date: '25 nov 2026', time: 'M. 28/11/2026',
        home: '3cg', away: '1sb', hs: 400, as: 130, status: 'finished', mvp: '3cg-1',
        homeScorers: [['David Ipoto', 9], ['Luc', 11], ['Paterne', 6], ['KJ', 1]],
        awayScorers: [['Aubain', 3], ['Joseph', 8], ['Keveen', 0], ['Hervé', 1]]
    },
    {
        id: 'm02', date: '11 nov 2026', time: 'M. 11/11/2026',
        home: '3lit', away: '1sb', hs: 840, as: 450, status: 'finished', mvp: '3lit-2',
        friendly: true,
        note: 'Match amical — ne compte pas pour le classement.',
        homeScorers: [['Aksanti', 2], ['Elie', 12], ['David Irenge', 2], ['David Kamole', 0]],
        awayScorers: [['Aubain', 3], ['Zénon', 8], ['Keveen', 4], ['Joseph', 2]]
    },
    {
        id: 'm03', date: '11 nov 2026', time: 'M. 11/11/2026',
        home: '1sa', away: '2sa', hs: 590, as: 510, status: 'finished', mvp: '1sa-4',
        homeScorers: [['Triomphe', 5], ['Noé', 5], ['Exaucé', 2], ['Franck', 12], ['Jonathan', 0]],
        awayScorers: [['Elie', 1], ['Damien', 3], ['Ariana', 4], ['Michaella', 5]]
    },
    {
        id: 'm04', date: '11 nov 2026', time: 'M. 11/11/2026',
        home: '3sb', away: '2sb', hs: 970, as: 375, status: 'finished', mvp: '3sb-2',
        homeScorers: [['Hervé', 6], ['Emma-Gaël', 16], ['Daniel', 1], ['Russel', 1], ['Gradi', 2], ['Don-Béni', 5]],
        awayScorers: [['Karol', 3], ['Christ-Vie', 6], ['Mango', 9]]
    },
    {
        id: 'm05', date: '21 oct 2026', time: 'M. 21/10/2026',
        home: '3sb', away: '2sa', hs: 1050, as: 230, status: 'finished', mvp: '3sb-1',
        homeScorers: [['Hervé', 17], ['Emma-Gaël', 7], ['Daniel', 6], ['Gradi', 2], ['Pierre-Noel', 0]],
        awayScorers: [['Emmanuel', 5], ['Elie', 4], ['Damien', 5], ['Michaella', 3]]
    },
    {
        id: 'm06', date: '9 dec 2026', time: 'M. 09/12/2026',
        home: '2sa', away: '2lit', hs: 420, as: 190, status: 'finished', mvp: '2lit-3',
        homeScorers: [['Michaella', 4], ['Damien', 3], ['Glad', 5], ['Emmanuel', 5]],
        awayScorers: [['Landry', 1], ['Raphaël', 9], ['Marlène', 9], ['Keren', 0]]
    },
    {
        id: 'm07', date: '21 oct 2026', time: 'M. 21/11/2026',
        home: '3sa', away: '1lit', hs: 1150, as: 1230, status: 'finished', mvp: '1lit-1',
        homeScorers: [['Jérome', 15], ['Chrispin', 7], ['Jojo', 4], ['Bertrand', 4]],
        awayScorers: [['Seigneur', 15], ['Marie-France', 1], ['Bénédicte', 0], ['Gloire', 12]]
    },
    {
        id: 'm08', date: '11 nov 2026', time: 'M. 11/11/2026',
        home: '3sa', away: '3cg', hs: 720, as: 690, status: 'finished', mvp: '3cg-3',
        homeScorers: [['Jérome', 10], ['Chrispin', 5], ['Bertrand', 9], ['Gaël', 1], ['Jojo', 1]],
        awayScorers: [['Luc', 12], ['Paterne', 6], ['David Barhinji', 0], ['David Ipoto', 14]]
    },
    {
        id: 'm09', date: '9 dec 2026', time: 'M. 09/12/2026',
        home: '3cg', away: '2cg', hs: 670, as: 250, status: 'finished', mvp: '3cg-1',
        note: 'Ils avaient 870 au départ mais 670 maintenant parce qu\'on leur a enlevé les forfaits de la veille.',
        homeScorers: [['David Ipoto', 9], ['Luc', 11], ['Paterne', 9], ['KJ', 3]],
        awayScorers: [['Gaëtan', 2], ['Elie', 3], ['Aurélien', 3], ['Bruno', 2]]
    },
    {
        id: 'm10', date: '21 oct 2026', time: 'M. 21/10/2026',
        home: '2lit', away: '2cg', hs: 262, as: 240, status: 'finished',
        note: 'Match joué avec joueurs (forfaits).'
    },
    {
        id: 'm11', date: '21 oct 2026', time: 'M. 21/10/2026',
        home: '1sb', away: '1cga', hs: 600, as: 470, status: 'finished',
        note: 'Match joué avec joueurs (forfaits).'
    },
    {
        id: 'm12', date: '07 oct 2026', time: 'M. 07/10/2026',
        home: '1lit', away: '1sa', hs: 840, as: 750, status: 'finished', mvp: '1lit-1',
        homeScorers: [['Seigneur', 14], ['Joao', 4], ['François', 9], ['Gloire', 8], ['Bénédicte', 0], ['Marie-France', 0], ['Yavann', 0]],
        awayScorers: [['Joé', 3], ['Triomphe', 9], ['Noé', 9], ['Franck', 13]]
    },
    {
        id: 'm13', date: '9 dec 2026', time: 'M. 09/12/2026',
        home: '2sb', away: '1lit', hs: 830, as: 770, status: 'finished', mvp: '1lit-1',
        homeScorers: [['Michael', 5], ['Joseph', 5], ['Raphaël', 10], ['Mango', 5]],
        awayScorers: [['Seigneur', 12], ['Benny', 1], ['Yavann', 3], ['Marie-France', 3], ['Gloire', 3]]
    },
    // FORFAITS
    {
        id: 'm14', date: '09 dec 2026', time: 'M. 09/12/2026',
        home: '1sa', away: '1cgb', hs: 300, as: 0, status: 'finished',
        forfeit: true, note: 'Victoire par forfait (300 - 0).'
    },
    {
        id: 'm15', date: '11 Fév 2026', time: 'M. 11/02/2026',
        home: '2cg', away: '1cga', hs: 300, as: 0, status: 'finished',
        forfeit: true, note: 'Victoire par forfait (300 - 0).'
    },
    {
        id: 'm16', date: '11 nov 2026', time: 'M. 11/11/2026',
        home: '3lit', away: '1cgb', hs: 300, as: 0, status: 'finished',
        forfeit: true, note: 'Victoire par forfait (300 - 0).'
    },
    {
        id: 'm17', date: '21 oct 2026', time: 'M. 21/10/2026',
        home: '1sb', away: '1cgb', hs: 300, as: 0, status: 'finished',
        forfeit: true, note: 'Victoire par forfait (300 - 0).'
    },
    {
        id: 'm18', date: '07 oct 2026', time: 'M. 07/10/2026',
        home: '3lit', away: '2lit', hs: 300, as: 0, status: 'finished',
        forfeit: true, note: 'Victoire par forfait (300 - 0).'
    },
    {
        id: 'm19', date: '16 dec 2026', time: 'M. 16/12/2026',
        home: '3cg', away: '2sb', hs: 810, as: 870, status: 'finished', mvp: '2sb-3',
        homeScorers: [['Elie', 2], ['Luc', 7], ['Daniel', 6], ['Paterne', 10]],
        awayScorers: [['Michael', 1], ['Joseph', 6], ['Audry', 4], ['Mango', 10], ['Raphaël', 1]]
    },
    {
        id: 'm20', date: '16 dec 2026', time: 'M. 16/12/2026',
        home: '1sb', away: '2lit', hs: 590, as: 430, status: 'finished', mvp: '2lit-2',
        homeScorers: [['Aubain', 5], ['Keveen', 8], ['Hervé', 6]],
        awayScorers: [['Raphaël', 11], ['Damien', 2]]
    },
    {
        id: 'm21', date: '16 dec 2026', time: 'M. 16/12/2026',
        home: '3sb', away: '3lit', hs: 1250, as: 250, status: 'finished', mvp: '3sb-1',
        homeScorers: [['Gradi', 2], ['Daniel', 3], ['Emma-Gaël', 13], ['Hervé', 25]],
        awayScorers: [['Elie', 6], ['Merveille', 2], ['David', 1]]
    },
    {
        id: 'm22', date: '16 dec 2026', time: 'M. 16/12/2026',
        home: '1cga', away: '1cgb', hs: 300, as: 0, status: 'finished',
        forfeit: true, note: 'Victoire par forfait (300 - 0).'
    },
];

// ============================================================
// CALCUL AUTOMATIQUE DES STATS DES CLASSES
// ============================================================
function classByIdRaw(id) {
    return CLASSES.find(c => c.id === id);
}

MATCHES.forEach(m => {
    if (m.status !== 'finished' || m.friendly) return;
    const home = classByIdRaw(m.home);
    const away = classByIdRaw(m.away);
    if (!home || !away) return;

    home.played++; away.played++;
    home.pf += m.hs; home.pa += m.as;
    away.pf += m.as; away.pa += m.hs;

    if (m.hs > m.as) { home.won++; away.lost++; }
    else if (m.as > m.hs) { away.won++; home.lost++; }
    else { home.draw++; away.draw++; }
});

// ============================================================
// HELPERS
// ============================================================
const classById = id => CLASSES.find(c => c.id === id);
const playerById = id => PLAYERS.find(p => p.id === id);
const matchById = id => MATCHES.find(m => m.id === id);
const pointsOf = c => c.won * 3 + c.draw;
const diffOf = c => c.pf - c.pa;

// Confrontation directe (départage)
function headToHeadDiff(teamA, teamB) {
    let diff = 0;
    MATCHES.forEach(m => {
        if (m.status !== 'finished' || m.friendly) return;
        if (m.home === teamA && m.away === teamB) diff += (m.hs > m.as ? 1 : (m.hs < m.as ? -1 : 0));
        else if (m.home === teamB && m.away === teamA) diff += (m.as > m.hs ? 1 : (m.as < m.hs ? -1 : 0));
    });
    return diff;
}

function getStandings() {
    return CLASSES
        .map(c => ({ ...c, points: pointsOf(c), diff: diffOf(c) }))
        .sort((a, b) =>
            b.points - a.points ||
            b.diff - a.diff ||
            b.pf - a.pf ||
            headToHeadDiff(b.id, a.id)
        );
}

function topScorersSorted() {
    return [...PLAYERS].sort((a, b) => b.points - a.points || b.mvps - a.mvps);
}

// ============================================================
// NAVIGATION
// ============================================================
function showView(name) {
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    document.getElementById('view-' + name).classList.remove('hidden');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === name));
    window.scrollTo(0, 0);

    if (name === 'home') renderHome();
    if (name === 'standings') renderStandings();
    if (name === 'matches') renderMatches();
    if (name === 'classes') renderClasses();
    if (name === 'players') renderPlayers();
}

function showMatch(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    document.getElementById('view-match').classList.remove('hidden');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    window.scrollTo(0, 0);
    renderMatchDetail(id);
}

function showClass(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    document.getElementById('view-class').classList.remove('hidden');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    window.scrollTo(0, 0);
    renderClassDetail(id);
}

function showPlayer(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    document.getElementById('view-player').classList.remove('hidden');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    window.scrollTo(0, 0);
    renderPlayerDetail(id);
}

// ============================================================
// RENDER : ACCUEIL
// ============================================================
function renderHome() {
    const standings = getStandings();
    document.getElementById('home-standings').innerHTML = standings.slice(0, 8).map((c, i) => `
        <div class="match-row" onclick="showClass('${c.id}')" style="cursor:pointer">
            <div class="match-team">
                <span><span class="pos-badge qual">${i + 1}</span> &nbsp; ${c.name}</span>
                <span class="score">${c.points} pts</span>
            </div>
        </div>
    `).join('');

    const upcoming = MATCHES.filter(m => m.status === 'upcoming').slice(0, 4);
    document.getElementById('home-upcoming').innerHTML = upcoming.map(matchRowHTML).join('') ||
        '<p class="hint">Aucun match à venir prochainement.</p>';

    const past = MATCHES.filter(m => m.status === 'finished').slice(-4).reverse();
    document.getElementById('home-results').innerHTML = past.map(matchRowHTML).join('');
}

// ============================================================
// RENDER : CLASSEMENT
// ============================================================
function renderStandings() {
    const tbody = document.querySelector('#standings-table tbody');
    tbody.innerHTML = getStandings().map((c, i) => `
        <tr class="${i < 8 ? 'qualified' : ''}">
            <td><span class="pos-badge ${i < 8 ? 'qual' : 'noqual'}">${i + 1}</span></td>
            <td><a class="team-link" onclick="showClass('${c.id}')">${c.name}</a></td>
            <td>${c.played}</td><td>${c.won}</td><td>${c.draw}</td><td>${c.lost}</td>
            <td>${c.pf}</td><td>${c.pa}</td>
            <td>${c.diff > 0 ? '+' + c.diff : c.diff}</td>
            <td><strong>${c.points}</strong></td>
        </tr>
    `).join('');
}

// ============================================================
// RENDER : MATCHS
// ============================================================
function matchRowHTML(m) {
    const home = classById(m.home);
    const away = classById(m.away);
    const finished = m.status === 'finished';
    const homeWin = finished && m.hs > m.as;
    const awayWin = finished && m.as > m.hs;
    const mvp = m.mvp ? playerById(m.mvp) : null;

    let badgeHTML = finished ? '<span class="badge-finished">Terminé</span>' : '<span class="badge-upcoming">À venir</span>';
    if (m.friendly) badgeHTML += ' <span class="badge-friendly">Amical</span>';
    if (m.forfeit) badgeHTML += ' <span class="badge-forfeit">Forfait</span>';

    return `
        <div class="match-row" onclick="showMatch('${m.id}')">
            <div class="match-teams">
                <div class="match-team ${homeWin ? 'winner' : (finished && !homeWin && m.hs < m.as ? 'loser' : '')}">
                    <span>${home.name}</span>
                    <span class="score">${finished ? m.hs : '-'}</span>
                </div>
                <div class="match-team ${awayWin ? 'winner' : (finished && !awayWin && m.as < m.hs ? 'loser' : '')}">
                    <span>${away.name}</span>
                    <span class="score">${finished ? m.as : '-'}</span>
                </div>
            </div>
            <div class="match-info">
                <div>${m.date} · ${m.time}</div>
                ${badgeHTML}
                ${mvp ? `<div class="mvp">⭐ MVP: ${mvp.name}</div>` : ''}
            </div>
        </div>
    `;
}

function renderMatches() {
    const upcomingList = MATCHES.filter(m => m.status === 'upcoming');
    const pastList = MATCHES.filter(m => m.status === 'finished').reverse();

    document.getElementById('matches-upcoming').innerHTML =
        upcomingList.map(matchRowHTML).join('') ||
        '<p class="hint">Aucun match programmé.</p>';

    document.getElementById('matches-past').innerHTML =
        pastList.map(matchRowHTML).join('') ||
        '<p class="hint">Aucun match terminé.</p>';

    const upcomingTab = document.querySelector('.tab-btn[data-tab="upcoming"]');
    const pastTab = document.querySelector('.tab-btn[data-tab="past"]');
    const upcomingDiv = document.getElementById('matches-upcoming');
    const pastDiv = document.getElementById('matches-past');

    function switchTab(tab) {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        if (tab === 'upcoming') {
            upcomingTab.classList.add('active');
            upcomingDiv.classList.remove('hidden');
            pastDiv.classList.add('hidden');
        } else {
            pastTab.classList.add('active');
            pastDiv.classList.remove('hidden');
            upcomingDiv.classList.add('hidden');
        }
    }

    switchTab(upcomingList.length > 0 ? 'upcoming' : 'past');

    upcomingTab.onclick = () => switchTab('upcoming');
    pastTab.onclick = () => switchTab('past');
}

function scorersTableHTML(title, scorers) {
    if (!scorers || !scorers.length) {
        return `<div class="card"><h3>${title}</h3><p class="hint">Détail des marqueurs non disponible.</p></div>`;
    }
    const sorted = [...scorers].sort((a, b) => b[1] - a[1]);
    return `
        <div class="card">
            <h3>${title}</h3>
            <div class="table-wrap">
                <table>
                    <thead><tr><th>Joueur</th><th style="text-align:right">Points</th></tr></thead>
                    <tbody>
                        ${sorted.map(([name, pts]) => `
                            <tr>
                                <td><strong>${name}</strong></td>
                                <td style="text-align:right;font-weight:700">${pts} pts</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderMatchDetail(id) {
    const m = matchById(id);
    const home = classById(m.home);
    const away = classById(m.away);
    const mvp = m.mvp ? playerById(m.mvp) : null;
    const finished = m.status === 'finished';

    let scoreHTML;
    if (finished) {
        scoreHTML = `<div class="match-score-big">${home.name} <span>${m.hs} - ${m.as}</span> ${away.name}</div>`;
    } else {
        scoreHTML = `<div class="match-score-big">${home.name} <span>vs</span> ${away.name}</div>`;
    }

    let badges = finished ? '<span class="badge-finished">Terminé</span>' : '<span class="badge-upcoming">À venir</span>';
    if (m.friendly) badges += ' <span class="badge-friendly">Match amical (hors classement)</span>';
    if (m.forfeit) badges += ' <span class="badge-forfeit">Forfait</span>';

    let noteHTML = m.note ? `<div class="match-note">📝 <strong>Note :</strong> ${m.note}</div>` : '';

    let mvpHTML = '';
    if (mvp) {
        mvpHTML = `
            <div class="card">
                <h3>⭐ Homme du match (MVP)</h3>
                <div class="mvp-card">
                    <div class="mvp-icon">🏅</div>
                    <h4>${mvp.name}</h4>
                    <p>${classById(mvp.classId).name} · ${mvp.points} pts cumulés</p>
                    <p style="margin-top:0.75rem">
                        <span class="mvp-link" onclick="showPlayer('${mvp.id}')">Voir la fiche du joueur →</span>
                    </p>
                </div>
            </div>
        `;
    }

    let scorersHTML = '';
    if (m.homeScorers || m.awayScorers) {
        scorersHTML = `
            <div class="grid-2">
                ${scorersTableHTML(`🏠 Marqueurs — ${home.name}`, m.homeScorers)}
                ${scorersTableHTML(`✈️ Marqueurs — ${away.name}`, m.awayScorers)}
            </div>
        `;
    }

    document.getElementById('match-detail').innerHTML = `
        <div class="match-detail-header">
            <p class="match-date">${m.date} · ${m.time}</p>
            <h2>${finished ? 'Match terminé' : 'Match à venir'}</h2>
            ${scoreHTML}
            <div>${badges}</div>
            ${noteHTML}
        </div>
        ${scorersHTML}
        <div class="grid-2">
            <div class="card">
                <h3>🏠 ${home.name}</h3>
                <div class="class-stats"><span>${home.won}V · ${home.draw}N · ${home.lost}D</span></div>
                <p class="hint" style="margin-top:0.75rem">${home.pf} pts pour · ${home.pa} pts contre</p>
                <p style="margin-top:0.75rem"><a class="team-link" onclick="showClass('${home.id}')">Voir la classe →</a></p>
            </div>
            <div class="card">
                <h3>✈️ ${away.name}</h3>
                <div class="class-stats"><span>${away.won}V · ${away.draw}N · ${away.lost}D</span></div>
                <p class="hint" style="margin-top:0.75rem">${away.pf} pts pour · ${away.pa} pts contre</p>
                <p style="margin-top:0.75rem"><a class="team-link" onclick="showClass('${away.id}')">Voir la classe →</a></p>
            </div>
        </div>
        ${mvpHTML}
    `;
}

// ============================================================
// RENDER : CLASSES
// ============================================================
function renderClasses() {
    const standings = getStandings();
    document.getElementById('classes-grid').innerHTML = standings.map((c, i) => `
        <div class="class-card" onclick="showClass('${c.id}')">
            <h4>${c.name}</h4>
            <div class="class-pos">#${i + 1} · ${c.points} pts</div>
            <div class="class-stats">
                <span>${c.won}V</span><span>${c.draw}N</span><span>${c.lost}D</span>
            </div>
        </div>
    `).join('');
}

function renderClassDetail(id) {
    const c = classById(id);
    const standings = getStandings();
    const pos = standings.findIndex(s => s.id === id) + 1;
    const players = PLAYERS.filter(p => p.classId === id).sort((a, b) => b.points - a.points);
    const matches = MATCHES.filter(m => m.home === id || m.away === id);
    const past = matches.filter(m => m.status === 'finished').reverse();
    const upcoming = matches.filter(m => m.status === 'upcoming');

    document.getElementById('class-detail').innerHTML = `
        <div class="match-detail-header">
            <h2>${c.name}</h2>
            <p class="match-date">#${pos} du classement · ${pointsOf(c)} points</p>
        </div>

        <div class="stats-grid">
            <div class="stat-box"><div class="stat-value">${c.played}</div><div class="stat-label">Matchs joués</div></div>
            <div class="stat-box"><div class="stat-value">${c.won}</div><div class="stat-label">Victoires</div></div>
            <div class="stat-box"><div class="stat-value">${c.draw}</div><div class="stat-label">Nuls</div></div>
            <div class="stat-box"><div class="stat-value">${c.lost}</div><div class="stat-label">Défaites</div></div>
            <div class="stat-box"><div class="stat-value">${c.pf}</div><div class="stat-label">Points pour</div></div>
            <div class="stat-box"><div class="stat-value">${c.pa}</div><div class="stat-label">Points contre</div></div>
        </div>

        <div class="card">
            <h3>👥 Joueurs (${players.length})</h3>
            <div class="table-wrap">
                <table>
                    <thead><tr><th>Joueur</th><th>Points</th><th>MVP</th></tr></thead>
                    <tbody>
                        ${players.map(p => `
                            <tr onclick="showPlayer('${p.id}')" style="cursor:pointer">
                                <td><strong>${p.name}</strong></td>
                                <td>${p.points}</td>
                                <td>${p.mvps}</td>
                            </tr>
                        `).join('') || '<tr><td colspan="3" class="hint" style="text-align:center">Aucun joueur enregistré individuellement.</td></tr>'}
                    </tbody>
                </table>
            </div>
        </div>

        <div class="card">
            <h3>⚡ Matchs à venir</h3>
            <div class="matches-list">${upcoming.map(matchRowHTML).join('') || '<p class="hint">Aucun match programmé.</p>'}</div>
        </div>

        <div class="card">
            <h3>🎯 Derniers résultats</h3>
            <div class="matches-list">${past.map(matchRowHTML).join('') || '<p class="hint">Aucun match joué.</p>'}</div>
        </div>
    `;
}

// ============================================================
// RENDER : JOUEURS
// ============================================================
let playersRendered = [];

function renderPlayers() {
    const searchInput = document.getElementById('player-search');
    searchInput.value = '';
    searchInput.oninput = () => filterPlayers(searchInput.value);
    playersRendered = topScorersSorted();
    drawPlayersTable(playersRendered);
}

function filterPlayers(query) {
    const q = query.toLowerCase().trim();
    if (!q) return drawPlayersTable(playersRendered);
    const filtered = playersRendered.filter(p =>
        p.name.toLowerCase().includes(q) || classById(p.classId).name.toLowerCase().includes(q)
    );
    drawPlayersTable(filtered);
}

function drawPlayersTable(list) {
    const tbody = document.querySelector('#players-table tbody');
    tbody.innerHTML = list.map((p, i) => `
        <tr onclick="showPlayer('${p.id}')" style="cursor:pointer">
            <td>${i + 1}</td>
            <td><strong>${p.name}</strong></td>
            <td>${classById(p.classId).name}</td>
            <td>${p.points}</td>
            <td>${p.mvps > 0 ? '⭐ ' + p.mvps : '—'}</td>
        </tr>
    `).join('') || '<tr><td colspan="5" style="text-align:center;color:#8a95a8">Aucun joueur trouvé.</td></tr>';
}

function renderPlayerDetail(id) {
    const p = playerById(id);
    const cls = classById(p.classId);
    const sorted = topScorersSorted();
    const rank = sorted.findIndex(s => s.id === id) + 1;
    const mvpMatches = MATCHES.filter(m => m.mvp === id);
    const initials = p.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

    document.getElementById('player-detail').innerHTML = `
        <div class="player-detail-header">
            <div class="player-avatar">${initials}</div>
            <h2>${p.name}</h2>
            <p class="match-date">${cls.name} · #${rank} du classement</p>
        </div>

        <div class="stats-grid">
            <div class="stat-box"><div class="stat-value">${p.points}</div><div class="stat-label">Points cumulés</div></div>
            <div class="stat-box"><div class="stat-value">${p.mvps}</div><div class="stat-label">Titres MVP</div></div>
            <div class="stat-box"><div class="stat-value">#${rank}</div><div class="stat-label">Classement</div></div>
        </div>

        <div class="card">
            <h3>🏅 Matchs où ${p.name} a été MVP</h3>
            <div class="matches-list">
                ${mvpMatches.map(matchRowHTML).join('') || '<p class="hint">Aucun titre MVP pour le moment.</p>'}
            </div>
        </div>

        <div class="card">
            <h3>👥 Sa classe</h3>
            <p style="margin-bottom:0.75rem"><a class="team-link" onclick="showClass('${cls.id}')">${cls.name} →</a></p>
            <p class="hint">${cls.won} victoires · ${cls.draw} nuls · ${cls.lost} défaites · ${pointsOf(cls)} pts</p>
        </div>
    `;
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.onclick = () => showView(btn.dataset.view);
    });
    renderHome();
});
