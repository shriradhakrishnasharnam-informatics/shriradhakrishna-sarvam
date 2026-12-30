/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 * Founder: B. R. Shriradhakrishnasharnam
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

(function (global) {
  'use strict';

  /* =========================================================================
     1. STORAGE KEYS & SACRED CONSTANTS (Respectful Naam-Smarana)
     ========================================================================= */
  const SAVE_KEY = 'srk_chaturanga_save_v1';
  const PREF_KEY = 'srk_chaturanga_prefs_v1';
  const NAAM_KEY = 'srk_chaturanga_naam_v1';

  const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const PIECE_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

  const NAAM_LIST = [
    { sa: 'जय श्रीराधाकृष्णः', hi: 'जय श्रीराधाकृष्ण', en: 'Jai Shriradhakrishna' },
    { sa: 'श्रीराधाकृष्णाय नमः', hi: 'श्रीराधाकृष्ण', en: 'Shriradhakrishna' },
    { sa: 'श्रीराधामाधवः', hi: 'श्रीराधामाधव', en: 'Shriradhamadhava' },
    { sa: 'श्रीराधागोविन्दः', hi: 'श्रीराधागोविन्द', en: 'Shriradhagovinda' },
    { sa: 'श्रीराधाकेशवः', hi: 'श्रीराधाकेशव', en: 'Shriradhakeshava' },
    { sa: 'श्रीराधामधुसूदनः', hi: 'श्रीराधामधुसूदन', en: 'Shriradhamadhusudana' },
    { sa: 'श्रीराधाहरिः', hi: 'श्रीराधाहरि', en: 'Shriradhahari' },
    { sa: 'श्रीराधानन्दनन्दनः', hi: 'श्रीराधानन्दनन्दन', en: 'Shriradhanandanandana' },
    { sa: 'श्रीराधाश्यामसुन्दरः', hi: 'श्रीराधाश्यामसुन्दर', en: 'Shriradhashyamasundara' },
    { sa: 'श्रीराधावल्लभः', hi: 'श्रीराधावल्लभ', en: 'Shriradhavallabha' },
    { sa: 'श्रीराधारमणः', hi: 'श्रीराधारमण', en: 'Shriradharamana' },
    { sa: 'श्रीराधादामोदरः', hi: 'श्रीराधादामोदर', en: 'Shriradhadamodara' },
    { sa: 'श्रीराधामुरलीमनोहरः', hi: 'श्रीराधामुरलीमनोहर', en: 'Shriradhamuralimanohara' },
    { sa: 'श्रीराधावृन्दावनविहारी', hi: 'श्रीराधावृन्दावनविहारी', en: 'Shriradhavrindavanavihari' },
    { sa: 'श्रीराधागिरिधरगोपालः', hi: 'श्रीराधागिरिधरगोपाल', en: 'Shriradhagiridharagopala' },
    { sa: 'श्रीराधावासुदेवः', hi: 'श्रीराधावासुदेव', en: 'Shriradhavasudeva' }
  ];

  const FLOAT_NAAMS = {
    hi: ['श्रीराधाकृष्ण', 'जय श्रीराधाकृष्ण', 'राधामाधव', 'राधागोविन्द', 'राधाकेशव', 'राधामधुसूदन', 'राधाहरि', 'राधानन्दनन्दन', 'राधाश्याम', 'राधावल्लभ', 'राधारमण', 'राधादामोदर', 'राधागिरिधारी', 'राधामुरलीमनोहर', 'राधागोपाल', 'राधाबाँकेबिहारी'],
    sa: ['श्रीराधाकृष्णः', 'जय श्रीराधाकृष्णः', 'राधामाधवः', 'राधागोविन्दः', 'राधाकेशवः', 'राधामधुसूदनः', 'राधाहरिः', 'राधानन्दनन्दनः', 'राधाश्यामः', 'राधावल्लभः', 'राधारमणः', 'राधादामोदरः', 'राधागिरिधारी', 'राधामुरलीमनोहरः', 'राधागोपालः', 'राधावासुदेवः'],
    en: ['Shriradhakrishna', 'Jai Shriradhakrishna', 'Radhamadhava', 'Radhagovinda', 'Radhakeshava', 'Radhamadhusudana', 'Radhahari', 'Radhanandanandana', 'Radhashyama', 'Radhavallabha', 'Radharamana', 'Radhadamodara', 'Radhagiridhari', 'Radhamuralimanohara', 'Radhagopala', 'Radhavasudeva']
  };

  const SHLOKAS = [
    {
      sa: 'समत्वं योग उच्यते — जय श्रीराधाकृष्णः',
      hi: 'समत्वं योग उच्यते — जय एवं पराजय में समभाव ही योग है।',
      en: 'Samatvam yoga uchyate — equanimity in victory and defeat is true yoga.'
    },
    {
      sa: 'योगः कर्मसु कौशलम् — शान्तचित्तेन क्रीडतु।',
      hi: 'योगः कर्मसु कौशलम् — शांत चित्त और कौशल से हर चाल चलें।',
      en: 'Yogah karmasu kaushalam — play each move with serene focus and skill.'
    },
    {
      sa: 'मनः प्रसादः सौम्यत्वं मौनमात्मविनिग्रहः।',
      hi: 'मन की प्रसन्नता, सौम्यता और आत्मसंयम ही सच्चा धैर्य है।',
      en: 'Serenity of mind, gentleness, and self-mastery are lasting strength.'
    },
    {
      sa: 'स्मरणं कीर्तनं विष्णोः — क्रीडायामपि नाम-स्मरणम्।',
      hi: 'क्रीड़ा के बीच भी श्रीराधाकृष्ण का मधुर नाम-स्मरण चित्त को पावन करता है।',
      en: 'Even amidst play, gentle remembrance of Shriradhakrishna calms the heart.'
    },
    {
      sa: 'धैर्यं सर्वत्र साधनम् — श्रीराधाकृष्णार्पणमस्तु।',
      hi: 'धैर्य हर स्थिति का आधार है — यह एकाग्र क्रीड़ा श्रीराधाकृष्ण को समर्पित।',
      en: 'Patience is the foundation of wisdom — dedicated with devotion to Shriradhakrishna.'
    }
  ];

  const BOARD_THEMES = [
    { id: 'vrindavan', light: '#f3e6cc', dark: '#4f7b7e', hi: 'वृन्दावन', sa: 'वृन्दावनम्', en: 'Vrindavan' },
    { id: 'sandalwood', light: '#f1dfbf', dark: '#9c6b43', hi: 'चन्दन', sa: 'चन्दनम्', en: 'Sandalwood' },
    { id: 'sharad', light: '#e8ecf6', dark: '#5c6f99', hi: 'शरद', sa: 'शरद्', en: 'Sharad' },
    { id: 'temple', light: '#f7ebd2', dark: '#9a5433', hi: 'मन्दिर', sa: 'मन्दिरम्', en: 'Temple' }
  ];

  /* =========================================================================
     2. TRILINGUAL UI STRINGS (hi | en | sa)
     ========================================================================= */
  const TEXT = {
    en: {
      greeting: 'Jai Shriradhakrishna',
      title: 'Shriradhakrishna Divya Chaturanga',
      subtitle: 'Sacred Offline Chess & Gentle Naam Smarana',
      naamCounter: 'Smarana',
      naamSessionTip: 'Tap to offer a quiet Naam Smarana chime (auto-counts every move)',
      focusEnter: 'Focus',
      focusExit: 'Exit Focus',
      rulesBtn: 'Rules',
      naadLabel: 'Naad',
      naadTitle: 'Toggle serene Sa-Pa-Sa tanpura ambient drone',
      soundTitle: 'Toggle tactile wooden & temple bell sounds',
      auraLabel: 'Naam Aura',
      lotusLabel: 'Center Lotus',
      finishLabel: 'Royal Gold Pieces',
      whiteToMove: 'White to move',
      blackToMove: 'Black to move',
      checkBadge: 'CHECK',
      gameOverBadge: 'GAME OVER',
      checkmateWhite: 'Checkmate — White wins',
      checkmateBlack: 'Checkmate — Black wins',
      stalemate: 'Draw by Stalemate',
      fiftyMove: 'Draw by 50-Move Rule',
      insufficient: 'Draw by Insufficient Material',
      repetition: 'Draw by Threefold Repetition',
      modeLabel: 'Game Mode',
      modeAi: 'vs AI',
      modePvp: '2 Players (Local)',
      diffLabel: 'AI Difficulty',
      diffEasy: 'Easy (Gentle)',
      diffMedium: 'Medium (Balanced)',
      diffHard: 'Hard (Tactical)',
      boardThemeLabel: 'Sacred Board Theme',
      playAs: 'Play as',
      sideWhite: 'White',
      sideBlack: 'Black',
      newGame: 'New Game',
      undo: 'Undo',
      hint: 'Hint',
      flip: 'Flip Board',
      copyPgn: 'Copy PGN',
      pgnCopied: 'Game PGN copied to clipboard.',
      pgnEmpty: 'Make a move first to copy PGN.',
      exportPgn: 'Save .pgn',
      moveHistory: 'Leela Scroll (Moves)',
      plies: 'plies',
      ply: 'ply',
      movesEmpty: 'Moves will appear here — Jai Shriradhakrishna',
      thinking: 'Thinking',
      you: 'You',
      ai: 'AI',
      p1: 'Player 1 (White)',
      p2: 'Player 2 (Black)',
      tipsTitle: 'Guidance & Chaturanga Wisdom',
      tipsToggle: 'Tips',
      tipsOnText: 'Tap any piece to see its legal moves and traditional Sanskrit Chaturanga role.',
      tipsOffTitle: 'Guidance Paused',
      tipsOffText: 'Re-enable Tips anytime to view piece roles, castling cues, and tactical explanations.',
      promoTitle: 'Pawn Promotion (Utkarsha)',
      promoSub: 'Choose a noble piece to elevate this humble step',
      rulesTitle: 'Divya Chaturanga — Rules & Devotional Philosophy',
      rulesSec1: '1. Pieces, Chaturanga Names & Values',
      rulesSec2: '2. Special Moves',
      rulesSec3: '3. Victory, Draw & Equanimity',
      rulesSec4: '4. Sacred Focus & Play Tips',
      close: 'Close',
      frameBorder: 'Radhe Krishna Radhe Krishna, Krishna Krishna Radhe Radhe · Radhe Shyam Radhe Shyam, Shyam Shyam Radhe Radhe',
      checkTip: 'The King is in check! Move the King, block the attack, or capture the attacker.',
      checkmateTip: 'Checkmate concludes this game. Remember victory and defeat calmly — Jai Shriradhakrishna!',
      stalemateTip: 'Stalemate! No legal moves remain while the King is safe — a peaceful draw.',
      castleTip: 'Castling! King moves safely to shelter while the Rook enters harmoniously.',
      epTip: 'En Passant! Special pawn capture right after an opponent pawn advances two squares.',
      promoTip: 'Promotion! Humble perseverance reaches the final rank and rises to',
      noLegalMoves: 'No legal moves for this piece right now.',
      tapHighlighted: 'Tap a highlighted square to move.',
      hintTitle: 'Gentle Suggestion',
      hintEscape: 'Suggested: {p} to {d} — shields the King safely from check.',
      hintCastle: 'Suggested: Castle ({c}) — shelters the King and activates the Rook.',
      hintPromo: 'Suggested: Promote pawn on {d} to {p} for tremendous strength.',
      hintCap: 'Suggested: {p} captures {c} on {d}.',
      hintCenter: 'Suggested: {p} to {d} — strengthens the sacred center.',
      hintDev: 'Suggested: Develop {p} to {d} for harmonious piece activity.',
      hintPos: 'Suggested: Move {p} to {d} to improve balance and coordination.',
      savedResumed: 'Previous match restored.',
      newMatchStarted: 'New match begun — Jai Shriradhakrishna!',
      castleRule: 'Castling (O-O / O-O-O): Move King 2 squares toward a Rook when neither moved, path is empty, and King is not in or passing through check.',
      epRule: 'En Passant: If an enemy pawn moves 2 squares past your pawn, you may capture it diagonally on the immediate next turn.',
      promoRule: 'Promotion: When a pawn reaches the far rank, it rises into a Queen, Rook, Bishop, or Knight.',
      checkRule: 'Check & Checkmate: Protect the King at all times. If no legal move removes check, the match concludes.',
      drawRule: 'Draws: Stalemate, threefold repetition, 50-move rule without pawn/capture, or insufficient material.',
      strat1: 'Center Harmony: Guide pawns and pieces toward d4, e4, d5, and e5.',
      strat2: 'Develop Calmly: Bring Knights and Bishops out before rushing the Queen.',
      strat3: 'Shelter Early: Castle in the opening to connect your Rooks.',
      strat4: 'Mindful Sight: Pause briefly before each move to see threats — like quiet Naam Smarana.',
      diffInfo: {
        easy: { title: 'Easy (Gentle)', badge: 'Casual AI', desc: 'Plays gently and leaves tactical openings — welcoming for beginners and calm play.' },
        medium: { title: 'Medium (Balanced)', badge: 'Depth 2', desc: 'Looks two plies ahead, develops thoughtfully, and respects material balance.' },
        hard: { title: 'Hard (Tactical)', badge: 'Depth 3 + Q-Search', desc: 'Calculates tactical exchanges deeply via alpha-beta pruning and quiescence search.' },
        pvp: { title: '2 Players (Local)', badge: 'Pass & Play', desc: 'Share the same tablet or phone face-to-face. Flip the board anytime.' }
      },
      pieces: {
        p: { name: 'Pawn (Padati · 1 pt)', short: 'Pawn', role: 'Moves forward 1 square (2 on first step), captures diagonally forward, and rises in promotion on the last rank.' },
        n: { name: 'Knight (Ashva · 3 pts)', short: 'Knight', role: 'Leaps in an L-shape (2+1 squares) — the sole piece able to soar over others.' },
        b: { name: 'Bishop (Gaja · 3 pts)', short: 'Bishop', role: 'Glides diagonally any distance, remaining faithful to its square color.' },
        r: { name: 'Rook (Ratha · 5 pts)', short: 'Rook', role: 'Travels straight along files and ranks; essential on open lines and castling.' },
        q: { name: 'Queen (Mantri · 9 pts)', short: 'Queen', role: 'Harmonizes Rook and Bishop across horizontal, vertical, and diagonal paths.' },
        k: { name: 'King (Raja · Priceless)', short: 'King', role: 'Steps 1 square in any direction (and castles). Steadiness guards the entire board.' }
      }
    },
    hi: {
      greeting: 'जय श्रीराधाकृष्ण',
      title: 'श्रीराधाकृष्ण दिव्य चतुरङ्गम्',
      subtitle: 'पावन ऑफ़लाइन शतरञ्ज एवं मधुर नाम-स्मरण',
      naamCounter: 'स्मरण',
      naamSessionTip: 'नाम-स्मरण घंटी हेतु टैप करें (प्रत्येक चाल पर स्वतः गणना होती है)',
      focusEnter: 'एकाग्र',
      focusExit: 'सामान्य दृश्य',
      rulesBtn: 'नियम',
      naadLabel: 'नाद',
      naadTitle: 'शांत सा-प-सा तानपूरा नाद चालू/बंद करें',
      soundTitle: 'काष्ठ ध्वनि एवं मन्दिर घंटी चालू/बंद करें',
      auraLabel: 'नाम आभा',
      lotusLabel: 'मध्य कमल',
      finishLabel: 'स्वर्ण-रुपहले मोहरे',
      whiteToMove: 'श्वेत की चाल',
      blackToMove: 'श्याम की चाल',
      checkBadge: 'किश्त (शह)',
      gameOverBadge: 'क्रीड़ा समाप्त',
      checkmateWhite: 'शह-मात — श्वेत विजयी',
      checkmateBlack: 'शह-मात — श्याम विजयी',
      stalemate: 'अवरोध-समान (ड्रॉ)',
      fiftyMove: '५०-चाल नियम से समान (ड्रॉ)',
      insufficient: 'अल्प बल के कारण समान (ड्रॉ)',
      repetition: 'त्रि-पुनरावृत्ति से समान (ड्रॉ)',
      modeLabel: 'खेल प्रकार',
      modeAi: 'बनाम AI',
      modePvp: '२ खिलाड़ी (स्थानीय)',
      diffLabel: 'AI स्तर',
      diffEasy: 'सरल (सौम्य)',
      diffMedium: 'मध्यम (सन्तुलित)',
      diffHard: 'कठिन (गम्भीर)',
      boardThemeLabel: 'पावन बिसात रंग',
      playAs: 'आपका पक्ष',
      sideWhite: 'श्वेत',
      sideBlack: 'श्याम',
      newGame: 'नया खेल',
      undo: 'चाल वापस',
      hint: 'सुझाव',
      flip: 'बिसात पलटें',
      copyPgn: 'PGN कॉपी',
      pgnCopied: 'खेल का PGN क्लिपबोर्ड पर कॉपी हुआ।',
      pgnEmpty: 'PGN कॉपी करने से पहले कम से कम एक चाल चलें।',
      exportPgn: '.pgn सहेजें',
      moveHistory: 'लीला-अभिलेख (चालें)',
      plies: 'चालें',
      ply: 'चाल',
      movesEmpty: 'आपकी चालें यहाँ दिखेंगी — जय श्रीराधाकृष्ण',
      thinking: 'चिन्तन',
      you: 'आप',
      ai: 'AI',
      p1: 'खिलाड़ी १ (श्वेत)',
      p2: 'खिलाड़ी २ (श्याम)',
      tipsTitle: 'मार्गदर्शन एवं चतुरङ्ग बोध',
      tipsToggle: 'मार्गदर्शन',
      tipsOnText: 'किसी भी मोहरे पर टैप करें और उसकी वैध चालें तथा पारम्परिक संस्कृत नाम जानें।',
      tipsOffTitle: 'मार्गदर्शन विराम',
      tipsOffText: 'मोहरों की चाल, कैसलिंग और रणनीतिक सुझाव देखने हेतु इसे कभी भी चालू करें।',
      promoTitle: 'पदाति उत्कर्ष (प्रमोशन)',
      promoSub: 'इस विनम्र कदम को उच्च रूप प्रदान करने हेतु मोहरा चुनें',
      rulesTitle: 'दिव्य चतुरङ्गम् — नियम एवं शांत साधना-भाव',
      rulesSec1: '१. मोहरे, चतुरङ्ग नाम एवं मान',
      rulesSec2: '२. विशेष चालें',
      rulesSec3: '३. विजय, समता (ड्रॉ) एवं समभाव',
      rulesSec4: '४. एकाग्र क्रीड़ा के सूत्र',
      close: 'बंद करें',
      frameBorder: 'राधे कृष्ण राधे कृष्ण, कृष्ण कृष्ण राधे राधे । राधे श्याम राधे श्याम, श्याम श्याम राधे राधे ॥',
      checkTip: 'राजा पर शह है! राजा को सुरक्षित हटाएँ, मार्ग रोकें, या आक्रमणकारी को रोकें।',
      checkmateTip: 'शह-मात के साथ यह खेल सम्पन्न हुआ। जय-पराजय में समभाव रखें — जय श्रीराधाकृष्ण!',
      stalemateTip: 'अवरोध-समान (स्टेलमेट)! राजा सुरक्षित है पर कोई वैध चाल शेष नहीं।',
      castleTip: 'कैसलिंग! राजा सुरक्षित स्थान पर गया और रथ सक्रिय रूप से खेल में आ गया।',
      epTip: 'आँ-पासाँ (En Passant)! प्रतिपक्षी पदाति के दो घर चलने पर यह विशेष चाल संभव होती है।',
      promoTip: 'उत्कर्ष (प्रमोशन)! धैर्यपूर्वक अंतिम पंक्ति पहुँचकर पदाति बना —',
      noLegalMoves: 'इस मोहरे के लिए अभी कोई वैध चाल उपलब्ध नहीं है।',
      tapHighlighted: 'चलने हेतु प्रकाशित खाने पर टैप करें।',
      hintTitle: 'सौम्य सुझाव',
      hintEscape: 'सुझाव: {p} को {d} पर ले जाएँ — इससे राजा शह से सुरक्षित होता है।',
      hintCastle: 'सुझाव: कैसलिंग ({c}) करें — राजा सुरक्षित और रथ सक्रिय होगा।',
      hintPromo: 'सुझाव: {d} पर पदाति का {p} में उत्कर्ष करें।',
      hintCap: 'सुझाव: {p} से {d} पर {c} का संग्रह करें।',
      hintCenter: 'सुझाव: {p} को {d} पर रखें — मध्य क्षेत्र में सन्तुलन बनेगा।',
      hintDev: 'सुझाव: {p} को {d} पर विकसित करें।',
      hintPos: 'सुझाव: बेहतर स्थिति के लिए {p} को {d} पर चलें।',
      savedResumed: 'आपका पिछला खेल पुनः लोड हो गया।',
      newMatchStarted: 'नया खेल आरम्भ — जय श्रीराधाकृष्ण!',
      castleRule: 'कैसलिंग (O-O / O-O-O): जब राजा और रथ पहले न चले हों, बीच के खाने रिक्त हों और राजा शह में न हो, तो राजा दो घर रथ की ओर जाता है।',
      epRule: 'आँ-पासाँ (En Passant): जब विरोधी पदाति दो घर आगे चलकर आपके पदाति के बगल में आए, तो तुरंत अगली चाल में तिरछे ले सकते हैं।',
      promoRule: 'उत्कर्ष (Promotion): अंतिम पंक्ति पहुँचने पर पदाति मन्त्री, रथ, गज या अश्व में बदल सकता है।',
      checkRule: 'शह और शह-मात: राजा की रक्षा सर्वोपरि है। यदि शह से बचने का कोई वैध उपाय न हो, तो खेल समाप्त होता है।',
      drawRule: 'समान (ड्रॉ): स्टेलमेट, एक जैसी स्थिति तीन बार, ५० चाल नियम या पर्याप्त बल का अभाव।',
      strat1: 'मध्य सन्तुलन: d4, e4, d5 और e5 की ओर मोहरों का प्रवाह बनाएँ।',
      strat2: 'क्रमबद्ध विकास: आरम्भ में अश्व और गज को शांत भाव से बाहर लाएँ।',
      strat3: 'सुरक्षा सर्वप्रथम: शुरुआती ८-१० चालों में कैसलिंग कर लें।',
      strat4: 'सजग दृष्टि: प्रत्येक चाल से पहले एक क्षण ठहरें — नाम-स्मरण की भाँति शांत एकाग्रता।',
      diffInfo: {
        easy: { title: 'सरल (सौम्य)', badge: 'सुलभ AI', desc: 'शान्त और सीखने-अनुकूल खेल, शुरुआती अभ्यास के लिए उत्तम।' },
        medium: { title: 'मध्यम (सन्तुलित)', badge: 'गहराई २', desc: 'दो चाल आगे विचार कर मध्य क्षेत्र और बल-सन्तुलन का ध्यान रखता है।' },
        hard: { title: 'कठिन (गम्भीर)', badge: 'गहराई ३ + खोज', desc: 'अल्फा-बीटा प्रूनिंग एवं गहन गणना से सशक्त चुनौती देता है।' },
        pvp: { title: '२ खिलाड़ी (स्थानीय)', badge: 'आमने-सामने', desc: 'एक ही टैबलेट या फ़ोन पर परिवार संग खेलें। आवश्यकतानुसार बिसात पलटें।' }
      },
      pieces: {
        p: { name: 'पदाति (Pawn · १ अंक)', short: 'पदाति', role: 'सीधा १ घर (पहली बार २ घर) चलता है, तिरछे सामने लेता है और अंतिम पंक्ति पर उत्कर्ष पाता है।' },
        n: { name: 'अश्व (Knight · ३ अंक)', short: 'अश्व', role: 'ढाई घर (L आकार) चलता है और अन्य मोहरों के ऊपर से कूद सकता है।' },
        b: { name: 'गज (Bishop · ३ अंक)', short: 'गज', role: 'तिरछी रेखा में कितनी भी दूर चलता है और सदैव एक ही रंग के खानों पर रहता है।' },
        r: { name: 'रथ (Rook · ५ अंक)', short: 'रथ', role: 'सीधी क्षैतिज या ऊर्ध्वाधर रेखा में चलता है; कैसलिंग में सहायक है।' },
        q: { name: 'मन्त्री (Queen · ९ अंक)', short: 'मन्त्री', role: 'सीधी और तिरछी दोनों दिशाओं में सर्वत्र विचरण करने वाला सबसे समर्थ मोहरा।' },
        k: { name: 'राजा (King · अमूल्य)', short: 'राजा', role: 'किसी भी दिशा में १ घर चलता है और कैसलिंग करता है। इसकी रक्षा से ही खेल चलता है।' }
      }
    },
    sa: {
      greeting: 'जय श्रीराधाकृष्णः',
      title: 'श्रीराधाकृष्ण-दिव्य-चतुरङ्गम्',
      subtitle: 'पवित्र-अन्तर्जालरहित-चतुरङ्गः नाम-स्मरणञ्च',
      naamCounter: 'स्मरणम्',
      naamSessionTip: 'नाम-स्मरण-घण्टायै स्पृशतु (प्रत्येक-पदे स्वतः गण्यते)',
      focusEnter: 'एकाग्रम्',
      focusExit: 'सामान्य-दृश्यम्',
      rulesBtn: 'नियमाः',
      naadLabel: 'नादः',
      naadTitle: 'शान्तं सा-प-सा तानपूरा-नादं चालयतु/स्थगयतु',
      soundTitle: 'काष्ठ-ध्वनिं मन्दिर-घण्टां च नियन्त्रयतु',
      auraLabel: 'नाम-आभा',
      lotusLabel: 'मध्य-कमलम्',
      finishLabel: 'स्वर्ण-रचना',
      whiteToMove: 'श्वेत-पक्षस्य चालः',
      blackToMove: 'श्याम-पक्षस्य चालः',
      checkBadge: 'आसन्न-त्रासः',
      gameOverBadge: 'क्रीडा समाप्ता',
      checkmateWhite: 'निरुत्तर-विजयः — श्वेत-पक्षः विजयी',
      checkmateBlack: 'निरुत्तर-विजयः — श्याम-पक्षः विजयी',
      stalemate: 'गति-रोधः (साम्यम्)',
      fiftyMove: 'पञ्चाशत्-पद-नियमात् साम्यम्',
      insufficient: 'अल्प-बलात् साम्यम्',
      repetition: 'त्रि-आवृत्त्या साम्यम्',
      modeLabel: 'क्रीडा-विधिः',
      modeAi: 'AI सह',
      modePvp: 'द्वौ क्रीडकौ',
      diffLabel: 'कठिन्य-स्तरः',
      diffEasy: 'सरलः',
      diffMedium: 'मध्यमः',
      diffHard: 'कठिनः',
      boardThemeLabel: 'चतुरङ्ग-पट-वर्णः',
      playAs: 'भवतः पक्षः',
      sideWhite: 'श्वेतः',
      sideBlack: 'श्यामः',
      newGame: 'नवा क्रीडा',
      undo: 'प्रत्यानयनम्',
      hint: 'सूचना',
      flip: 'पट-परिवर्तनम्',
      copyPgn: 'PGN प्रतिलिपिः',
      pgnCopied: 'क्रीडा-अभिलेखः (PGN) प्रतिलिपिकृतः।',
      pgnEmpty: 'प्रथमं एकं पदं चालयतु।',
      exportPgn: '.pgn रक्षतु',
      moveHistory: 'लीला-अभिलेखः (पदानि)',
      plies: 'पदानि',
      ply: 'पदम्',
      movesEmpty: 'पदानि अत्र दृश्यन्ते — जय श्रीराधाकृष्णः',
      thinking: 'चिन्तनम्',
      you: 'भवान्',
      ai: 'AI',
      p1: 'क्रीडकः १ (श्वेतः)',
      p2: 'क्रीडकः २ (श्यामः)',
      tipsTitle: 'मार्गदर्शनं चतुरङ्ग-बोधश्च',
      tipsToggle: 'सूचनाः',
      tipsOnText: 'कस्मिन्नपि चतुरङ्ग-पात्रे स्पृशतु, तस्य वैध-पदानि संस्कृत-भूमिकां च पश्यतु।',
      tipsOffTitle: 'सूचनाः स्थगिताः',
      tipsOffText: 'पदानां मार्गान् रणनीति-सूचनाश्च पुनः द्रष्टुं उद्घाटयतु।',
      promoTitle: 'पदाति-उत्कर्षः',
      promoSub: 'अस्य विनम्र-पदस्य उन्नतये पात्रं चिनोतु',
      rulesTitle: 'दिव्य-चतुरङ्गम् — नियमाः समभाव-दर्शनञ्च',
      rulesSec1: '१. पात्राणि, संस्कृत-नामानि मानानि च',
      rulesSec2: '२. विशिष्ट-पदानि',
      rulesSec3: '३. विजयः साम्यं समभावश्च',
      rulesSec4: '४. एकाग्र-क्रीडा-सूत्राणि',
      close: 'पिदधातु',
      frameBorder: 'राधे कृष्ण राधे कृष्ण, कृष्ण कृष्ण राधे राधे । राधे श्याम राधे श्याम, श्याम श्याम राधे राधे ॥',
      checkTip: 'नृपः आसन्न-त्रासे अस्ति! नृपं रक्षतु, मार्गं अवरुणद्धु, आक्रामकं वा निवारयतु।',
      checkmateTip: 'क्रीडा समाप्ता। जय-पराजये समत्वं धारयतु — जय श्रीराधाकृष्णः!',
      stalemateTip: 'गति-रोधः! नृपः सुरक्षितः परं न किञ्चित् वैधं पदम्।',
      castleTip: 'दुर्ग-संरक्षणम् (Castling)! नृपः सुरक्षितः, रथश्च सक्रियः जातः।',
      epTip: 'विशिष्ट-पदाति-ग्रहणम् (En Passant)!',
      promoTip: 'उत्कर्षः! पदातिः अन्तिमां पङ्क्तिं प्राप्य उन्नतः —',
      noLegalMoves: 'अस्य पात्रस्य कृते अधुना न कोऽपि वैधः मार्गः।',
      tapHighlighted: 'चलनाय प्रकाशिते कोष्ठे स्पृशतु।',
      hintTitle: 'सौम्य-सूचना',
      hintEscape: 'सूचना: {p} → {d} (नृपः सुरक्षितः भविष्यति)।',
      hintCastle: 'सूचना: दुर्ग-संरक्षणम् ({c})।',
      hintPromo: 'सूचना: {d} कोष्ठे पदातेः {p}-रूपेण उत्कर्षः।',
      hintCap: 'सूचना: {p} द्वारा {d} कोष्ठे ग्रहणम् ({c})।',
      hintCenter: 'सूचना: {p} → {d} (केन्द्र-सन्तुलनं वर्धते)।',
      hintDev: 'सूचना: {p} → {d} (सन्तुलितः विकासः)।',
      hintPos: 'सूचना: {p} → {d} (श्रेष्ठतरा स्थितिः)।',
      savedResumed: 'पूर्व-क्रीडा पुनःस्थापिता।',
      newMatchStarted: 'नूतना क्रीडा प्रारब्धा — जय श्रीराधाकृष्णः!',
      castleRule: 'दुर्ग-संरक्षणम् (O-O / O-O-O): नृप-रथयोः पूर्वं अचलितयोः, मध्य-कोष्ठेषु रिक्तेषु नृपे च सुरक्षिते, नृपः द्वौ कोष्ठौ रथं प्रति चलति।',
      epRule: 'En Passant: प्रतिपक्ष-पदातिना द्वौ कोष्ठौ अतिक्रान्ते सति तत्क्षणम् अग्रे पदे तिर्यग् ग्रहणम्।',
      promoRule: 'उत्कर्षः: अन्तिमां पङ्क्तिं प्राप्य पदातिः मन्त्री, रथः, गजः, अश्वो वा भवति।',
      checkRule: 'नृप-रक्षा: नृपः सर्वदा रक्षणीयः। निस्तार-अभावे क्रीडा समाप्यते।',
      drawRule: 'साम्यम्: गति-रोधः, त्रि-आवृत्तिः, पञ्चाशत्-पद-नियमः, अल्प-बलं वा।',
      strat1: 'केन्द्र-सन्तुलनम्: d4, e4, d5, e5 कोष्ठान् प्रति ध्यानं ददातु।',
      strat2: 'क्रमिक-विकासः: प्रारम्भे अश्वान् गजान् च शान्त्या निष्कासयतु।',
      strat3: 'शीघ्र-रक्षा: प्रारम्भे एव दुर्ग-संरक्षणम् करोतु।',
      strat4: 'सजग-दृष्टिः: प्रत्येक-पदात् पूर्वं एकं क्षणं विचिन्त्य नाम-स्मरणं करोतु।',
      diffInfo: {
        easy: { title: 'सरलः (सौम्यः)', badge: 'सुलभम्', desc: 'अभ्यासार्थं शान्तः सौम्यश्च क्रीडा-सहचरः।' },
        medium: { title: 'मध्यमः (सन्तुलितः)', badge: 'गभीरता २', desc: 'द्विपदान्तरं चिन्तयन् सन्तुलितं क्रीडति।' },
        hard: { title: 'कठिनः (गभीरः)', badge: 'गभीरता ३', desc: 'अल्फा-बीटा-प्रणाल्या गम्भीरं गणयति।' },
        pvp: { title: 'द्वौ क्रीडकौ', badge: 'प्रत्यक्षम्', desc: 'एकस्मिन् यन्त्रे सह क्रीडतु। पटं यदाकदा परिवर्तयतु।' }
      },
      pieces: {
        p: { name: 'पदातिः (Pawn · १)', short: 'पदातिः', role: 'अग्रे एकं (प्रथमं द्वौ) कोष्ठं चलति, तिर्यक् गृह्णाति, अन्तिमायां पङ्क्तौ उत्कर्षं प्राप्नोति।' },
        n: { name: 'अश्वः (Knight · ३)', short: 'अश्वः', role: 'अन्येषां उपरि उल्लङ्घ्य L-आकारेण चलति।' },
        b: { name: 'गजः (Bishop · ३)', short: 'गजः', role: 'तिर्यग्-रेखायां स्वे वर्ण-कोष्ठे सर्वदा चलति।' },
        r: { name: 'रथः (Rook · ५)', short: 'रथः', role: 'ऋजु-रेखासु चलति; दुर्ग-संरक्षणे च सहायकः।' },
        q: { name: 'मन्त्री (Queen · ९)', short: 'मन्त्री', role: 'ऋजु-तिर्यग्-मार्गयोः सर्वत्र प्रबलं पात्रम्।' },
        k: { name: 'नृपः (King · अमूल्यः)', short: 'नृपः', role: 'सर्वदिशि एकं कोष्ठं चलति दुर्ग-संरक्षणञ्च करोति।' }
      }
    }
  };

  /* =========================================================================
     3. CRISP MONOLINE UI SVGs (Zero Emojis) & STAUNTON PIECE SVGs
     ========================================================================= */
  const UI_ICONS = {
    lotus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2.2 3.2 3.2 6 3.2 8.5 0 2.6-1.4 4.5-3.2 5.5-1.8-1-3.2-2.9-3.2-5.5C8.8 9 9.8 6.2 12 3z"/><path d="M12 17c-2.5-.8-5.4-2.6-7.2-6 2.9-.1 5.3.9 7.2 3"/><path d="M12 17c2.5-.8 5.4-2.6 7.2-6-2.9-.1-5.3.9-7.2 3"/><path d="M4 17.5c2.7 1.7 5.5 2.5 8 2.5s5.3-.8 8-2.5"/></svg>',
    lotusBig: '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(100 100)"><circle r="86" stroke-dasharray="4 6" opacity="0.55"/><circle r="66" opacity="0.4"/><path d="M0-58 C18-32 22-8 0 18 C-22-8 -18-32 0-58Z" fill="currentColor" fill-opacity="0.16"/><path d="M0-58 C18-32 22-8 0 18 C-22-8 -18-32 0-58Z" transform="rotate(45)" fill="currentColor" fill-opacity="0.1"/><path d="M0-58 C18-32 22-8 0 18 C-22-8 -18-32 0-58Z" transform="rotate(90)" fill="currentColor" fill-opacity="0.16"/><path d="M0-58 C18-32 22-8 0 18 C-22-8 -18-32 0-58Z" transform="rotate(135)" fill="currentColor" fill-opacity="0.1"/><path d="M0-58 C18-32 22-8 0 18 C-22-8 -18-32 0-58Z" transform="rotate(180)" fill="currentColor" fill-opacity="0.16"/><path d="M0-58 C18-32 22-8 0 18 C-22-8 -18-32 0-58Z" transform="rotate(225)" fill="currentColor" fill-opacity="0.1"/><path d="M0-58 C18-32 22-8 0 18 C-22-8 -18-32 0-58Z" transform="rotate(270)" fill="currentColor" fill-opacity="0.16"/><path d="M0-58 C18-32 22-8 0 18 C-22-8 -18-32 0-58Z" transform="rotate(315)" fill="currentColor" fill-opacity="0.1"/><circle r="13" fill="currentColor" fill-opacity="0.28"/></g></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z"/><path d="M19 3v3M20.5 4.5h-3M5 18v2.5M6.2 19.2H3.8"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    soundOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    soundOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    naad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    compress: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h10a5 5 0 0 1 5 5v2"/><polyline points="3 10 8 5"/><polyline points="3 10 8 15"/></svg>',
    hint: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3h6c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2z"/></svg>',
    flip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16V4M7 4L3 8M7 4l4 4M17 8v12M17 20l4-4M17 20l-4-4"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>'
  };

  function getPieceSvg(color, type, finish = 'classic') {
    const isRoyal = finish === 'royal';
    const isWhite = color === 'w';
    const wFill = isRoyal ? '#FFF4D6' : '#FFFDF9';
    const wStroke = isRoyal ? '#523414' : '#111827';
    const bFill = isRoyal ? '#16253E' : '#1E2534';
    const bStroke = isRoyal ? '#0A1220' : '#0F172A';
    const bTrim = isRoyal ? '#F4C95D' : '#F8FAFC';

    const t = String(type || 'p').toLowerCase();
    const fill = isWhite ? wFill : bFill;
    const stroke = isWhite ? wStroke : bStroke;
    const trim = isWhite ? wStroke : bTrim;

    switch (t) {
      case 'k':
        return `<svg viewBox="0 0 45 45" class="ch-piece-svg" aria-hidden="true"><g fill="none" fill-rule="evenodd" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke="${isWhite ? stroke : trim}" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="${fill}" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="${fill}"/><path d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0" stroke="${trim}" stroke-width="1.25"/></g></svg>`;
      case 'q':
        return `<svg viewBox="0 0 45 45" class="ch-piece-svg" aria-hidden="true"><g fill="${fill}" fill-rule="evenodd" stroke="${stroke}" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2"/><circle cx="14" cy="9" r="2"/><circle cx="22.5" cy="7.5" r="2"/><circle cx="31" cy="9" r="2"/><circle cx="39" cy="12" r="2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.2-12.2L31 24.8l-.3-13.9-5.2 13.4-3-14.3-3 14.3-5.2-13.4L14 24.8 6.8 13.8 9 26z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" stroke="${trim}" stroke-width="1.2"/></g></svg>`;
      case 'r':
        return `<svg viewBox="0 0 45 45" class="ch-piece-svg" aria-hidden="true"><g fill="${fill}" fill-rule="evenodd" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23M14 29.5h17M12 35.5h21" fill="none" stroke="${trim}" stroke-width="1.15" stroke-linejoin="miter"/></g></svg>`;
      case 'b':
        return `<svg viewBox="0 0 45 45" class="ch-piece-svg" aria-hidden="true"><g fill="none" fill-rule="evenodd" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><g fill="${fill}" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 11-5 0 2.5 2.5 0 115 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke="${trim}" stroke-width="1.25" stroke-linejoin="miter"/></g></svg>`;
      case 'n':
        return `<svg viewBox="0 0 45 45" class="ch-piece-svg" aria-hidden="true"><g fill="none" fill-rule="evenodd" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="${fill}"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="${fill}"/><circle cx="9.5" cy="25.5" r="0.65" fill="${trim}" stroke="${trim}"/><circle cx="15" cy="15.5" r="0.85" fill="${trim}" stroke="${trim}"/><path d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z" fill="${trim}" stroke="none" opacity="${isWhite ? '0.18' : '0.32'}"/></g></svg>`;
      default:
        return `<svg viewBox="0 0 45 45" class="ch-piece-svg" aria-hidden="true"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round"/><path d="M16.5 34.5c3.5-1.5 8.5-1.5 12 0" fill="none" stroke="${trim}" stroke-width="1.15" opacity="0.65"/></svg>`;
    }
  }

  /* =========================================================================
     4. SACRED TEMPLE WEB AUDIO ENGINE (Wooden Click + Bell + Tanpura Naad)
     ========================================================================= */
  class TempleAudioEngine {
    constructor() {
      this.enabled = true;
      this.naadOn = false;
      this.ctx = null;
      this.droneNodes = null;
    }

    ensureCtx() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playTone(freqStart, freqEnd, dur, vol, type = 'triangle', delay = 0) {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, t0);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
      }
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    }

    play(kind) {
      if (!this.enabled) return;
      try {
        if (kind === 'move') {
          this.playTone(230, 118, 0.075, 0.13, 'triangle');
        } else if (kind === 'capture') {
          this.playTone(310, 95, 0.095, 0.15, 'triangle');
          this.playTone(528, 528, 0.24, 0.045, 'sine', 0.03);
        } else if (kind === 'chime') {
          // Soft temple ghanti resonance for Naam Smarana / Castle / Promotion
          this.playTone(523.25, 523.25, 0.65, 0.07, 'sine', 0);
          this.playTone(1046.5, 1046.5, 0.45, 0.03, 'sine', 0.01);
        } else if (kind === 'check') {
          this.playTone(587.33, 587.33, 0.42, 0.09, 'sine', 0);
          this.playTone(880, 880, 0.55, 0.07, 'sine', 0.09);
        } else if (kind === 'gameover') {
          this.playTone(523.25, 523.25, 0.9, 0.08, 'sine', 0);
          this.playTone(659.25, 659.25, 0.9, 0.065, 'sine', 0.14);
          this.playTone(783.99, 783.99, 1.1, 0.07, 'sine', 0.28);
        }
      } catch (_) {}
    }

    setNaad(on) {
      this.naadOn = Boolean(on);
      try {
        if (this.naadOn) {
          this.startDrone();
        } else {
          this.stopDrone();
        }
      } catch (_) {}
    }

    startDrone() {
      const ctx = this.ensureCtx();
      if (!ctx || this.droneNodes) return;
      const master = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 540;
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.045, ctx.currentTime + 1.2);

      // Gentle Sa-Pa-Sa tanpura harmonic chord (C3, G3, C4)
      const freqs = [130.81, 196.0, 261.63];
      const oscs = freqs.map((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = i === 1 ? 'triangle' : 'sine';
        o.frequency.value = f;
        g.gain.value = i === 0 ? 0.5 : (i === 1 ? 0.28 : 0.22);
        o.connect(g);
        g.connect(filter);
        o.start();
        return o;
      });

      // Slow breathing shimmer
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.18;
      lfoGain.gain.value = 110;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      filter.connect(master);
      master.connect(ctx.destination);
      this.droneNodes = { master, oscs, lfo };
    }

    stopDrone() {
      if (!this.droneNodes || !this.ctx) {
        this.droneNodes = null;
        return;
      }
      const { master, oscs, lfo } = this.droneNodes;
      this.droneNodes = null;
      const now = this.ctx.currentTime;
      try {
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(0.0001, now + 0.35);
        setTimeout(() => {
          oscs.forEach((o) => { try { o.stop(); } catch (_) {} });
          try { lfo.stop(); } catch (_) {}
          try { master.disconnect(); } catch (_) {}
        }, 420);
      } catch (_) {}
    }
  }

  /* =========================================================================
     5. FULL CHESS RULES ENGINE (Castling, En Passant, Promotion, 3-Fold, 50-Move)
     ========================================================================= */
  class ChessEngine {
    constructor() {
      this.reset();
    }

    reset() {
      this.board = this.createInitialBoard();
      this.turn = 'w';
      this.castling = { wK: true, wQ: true, bK: true, bQ: true };
      this.enPassant = null;
      this.halfMoveClock = 0;
      this.fullMoveNumber = 1;
      this.history = [];
      this.positionCounts = {};
      this.recordPosition();
    }

    createInitialBoard() {
      const backRank = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
      const b = Array.from({ length: 8 }, () => Array(8).fill(null));
      for (let c = 0; c < 8; c++) {
        b[0][c] = { type: backRank[c], color: 'b' };
        b[1][c] = { type: 'p', color: 'b' };
        b[6][c] = { type: 'p', color: 'w' };
        b[7][c] = { type: backRank[c], color: 'w' };
      }
      return b;
    }

    cloneBoard(board = this.board) {
      return board.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
    }

    getSnapshot() {
      return {
        board: this.cloneBoard(),
        turn: this.turn,
        castling: { ...this.castling },
        enPassant: this.enPassant ? { ...this.enPassant } : null,
        halfMoveClock: this.halfMoveClock,
        fullMoveNumber: this.fullMoveNumber,
        positionCounts: { ...this.positionCounts }
      };
    }

    restoreSnapshot(snap) {
      this.board = this.cloneBoard(snap.board);
      this.turn = snap.turn;
      this.castling = { ...snap.castling };
      this.enPassant = snap.enPassant ? { ...snap.enPassant } : null;
      this.halfMoveClock = snap.halfMoveClock;
      this.fullMoveNumber = snap.fullMoveNumber;
      this.positionCounts = { ...snap.positionCounts };
    }

    serialize() {
      return JSON.stringify({
        board: this.board,
        turn: this.turn,
        castling: this.castling,
        enPassant: this.enPassant,
        halfMoveClock: this.halfMoveClock,
        fullMoveNumber: this.fullMoveNumber,
        positionCounts: this.positionCounts,
        history: this.history
      });
    }

    loadSerialized(jsonStr) {
      const data = JSON.parse(jsonStr);
      if (!Array.isArray(data.board) || data.board.length !== 8 || !Array.isArray(data.history)) {
        throw new Error('Invalid save');
      }
      this.board = data.board;
      this.turn = data.turn === 'b' ? 'b' : 'w';
      this.castling = data.castling || { wK: false, wQ: false, bK: false, bQ: false };
      this.enPassant = data.enPassant || null;
      this.halfMoveClock = Number(data.halfMoveClock) || 0;
      this.fullMoveNumber = Number(data.fullMoveNumber) || 1;
      this.positionCounts = data.positionCounts || {};
      this.history = data.history;
    }

    getPositionKey() {
      let key = '';
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = this.board[r][c];
          key += p ? (p.color + p.type) : '.';
        }
      }
      key += '|' + this.turn;
      key += '|' + (this.castling.wK ? 'K' : '') + (this.castling.wQ ? 'Q' : '') + (this.castling.bK ? 'k' : '') + (this.castling.bQ ? 'q' : '');
      key += '|' + (this.enPassant ? `${this.enPassant.r},${this.enPassant.c}` : '-');
      return key;
    }

    recordPosition() {
      const key = this.getPositionKey();
      this.positionCounts[key] = (this.positionCounts[key] || 0) + 1;
    }

    inBounds(r, c) {
      return r >= 0 && r < 8 && c >= 0 && c < 8;
    }

    findKing(color, board = this.board) {
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = board[r][c];
          if (p && p.color === color && p.type === 'k') return { r, c };
        }
      }
      return null;
    }

    isSquareAttacked(r, c, byColor, board = this.board) {
      const pawnDir = byColor === 'w' ? 1 : -1;
      for (const dc of [-1, 1]) {
        const pr = r + pawnDir;
        const pc = c + dc;
        if (this.inBounds(pr, pc)) {
          const p = board[pr][pc];
          if (p && p.color === byColor && p.type === 'p') return true;
        }
      }

      const knightOffsets = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
      for (const [dr, dc] of knightOffsets) {
        const nr = r + dr;
        const nc = c + dc;
        if (this.inBounds(nr, nc)) {
          const p = board[nr][nc];
          if (p && p.color === byColor && p.type === 'n') return true;
        }
      }

      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const kr = r + dr;
          const kc = c + dc;
          if (this.inBounds(kr, kc)) {
            const p = board[kr][kc];
            if (p && p.color === byColor && p.type === 'k') return true;
          }
        }
      }

      const orthoDirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of orthoDirs) {
        let nr = r + dr;
        let nc = c + dc;
        while (this.inBounds(nr, nc)) {
          const p = board[nr][nc];
          if (p) {
            if (p.color === byColor && (p.type === 'r' || p.type === 'q')) return true;
            break;
          }
          nr += dr;
          nc += dc;
        }
      }

      const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      for (const [dr, dc] of diagDirs) {
        let nr = r + dr;
        let nc = c + dc;
        while (this.inBounds(nr, nc)) {
          const p = board[nr][nc];
          if (p) {
            if (p.color === byColor && (p.type === 'b' || p.type === 'q')) return true;
            break;
          }
          nr += dr;
          nc += dc;
        }
      }
      return false;
    }

    isInCheck(color = this.turn, board = this.board) {
      const king = this.findKing(color, board);
      if (!king) return false;
      return this.isSquareAttacked(king.r, king.c, color === 'w' ? 'b' : 'w', board);
    }

    generatePseudoLegalMoves(color = this.turn) {
      const moves = [];
      const opp = color === 'w' ? 'b' : 'w';

      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const piece = this.board[r][c];
          if (!piece || piece.color !== color) continue;

          if (piece.type === 'p') {
            const dir = color === 'w' ? -1 : 1;
            const startRow = color === 'w' ? 6 : 1;
            const promoRow = color === 'w' ? 0 : 7;
            const r1 = r + dir;

            if (this.inBounds(r1, c) && !this.board[r1][c]) {
              if (r1 === promoRow) {
                for (const promo of ['q', 'r', 'b', 'n']) {
                  moves.push({ from: { r, c }, to: { r: r1, c }, piece, promotion: promo });
                }
              } else {
                moves.push({ from: { r, c }, to: { r: r1, c }, piece });
                const r2 = r + dir * 2;
                if (r === startRow && !this.board[r2][c]) {
                  moves.push({ from: { r, c }, to: { r: r2, c }, piece, doublePush: true });
                }
              }
            }

            for (const dc of [-1, 1]) {
              const nc = c + dc;
              if (!this.inBounds(r1, nc)) continue;
              const target = this.board[r1][nc];
              if (target && target.color === opp) {
                if (r1 === promoRow) {
                  for (const promo of ['q', 'r', 'b', 'n']) {
                    moves.push({ from: { r, c }, to: { r: r1, c: nc }, piece, captured: target, promotion: promo });
                  }
                } else {
                  moves.push({ from: { r, c }, to: { r: r1, c: nc }, piece, captured: target });
                }
              } else if (this.enPassant && this.enPassant.r === r1 && this.enPassant.c === nc) {
                const epCaptured = this.board[r][nc];
                if (epCaptured && epCaptured.color === opp && epCaptured.type === 'p') {
                  moves.push({ from: { r, c }, to: { r: r1, c: nc }, piece, captured: epCaptured, enPassant: true });
                }
              }
            }
          } else if (piece.type === 'n') {
            const offsets = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
            for (const [dr, dc] of offsets) {
              const nr = r + dr;
              const nc = c + dc;
              if (!this.inBounds(nr, nc)) continue;
              const target = this.board[nr][nc];
              if (!target || target.color === opp) {
                moves.push({ from: { r, c }, to: { r: nr, c: nc }, piece, captured: target || null });
              }
            }
          } else if (piece.type === 'b' || piece.type === 'r' || piece.type === 'q') {
            const dirs = [];
            if (piece.type !== 'r') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
            if (piece.type !== 'b') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
            for (const [dr, dc] of dirs) {
              let nr = r + dr;
              let nc = c + dc;
              while (this.inBounds(nr, nc)) {
                const target = this.board[nr][nc];
                if (!target) {
                  moves.push({ from: { r, c }, to: { r: nr, c: nc }, piece });
                } else {
                  if (target.color === opp) {
                    moves.push({ from: { r, c }, to: { r: nr, c: nc }, piece, captured: target });
                  }
                  break;
                }
                nr += dr;
                nc += dc;
              }
            }
          } else if (piece.type === 'k') {
            for (let dr = -1; dr <= 1; dr++) {
              for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nr = r + dr;
                const nc = c + dc;
                if (!this.inBounds(nr, nc)) continue;
                const target = this.board[nr][nc];
                if (!target || target.color === opp) {
                  moves.push({ from: { r, c }, to: { r: nr, c: nc }, piece, captured: target || null });
                }
              }
            }
            const homeRow = color === 'w' ? 7 : 0;
            if (r === homeRow && c === 4 && !this.isSquareAttacked(homeRow, 4, opp)) {
              const canK = color === 'w' ? this.castling.wK : this.castling.bK;
              const rookK = this.board[homeRow][7];
              if (
                canK && rookK && rookK.type === 'r' && rookK.color === color &&
                !this.board[homeRow][5] && !this.board[homeRow][6] &&
                !this.isSquareAttacked(homeRow, 5, opp) &&
                !this.isSquareAttacked(homeRow, 6, opp)
              ) {
                moves.push({ from: { r, c }, to: { r: homeRow, c: 6 }, piece, castle: 'K' });
              }
              const canQ = color === 'w' ? this.castling.wQ : this.castling.bQ;
              const rookQ = this.board[homeRow][0];
              if (
                canQ && rookQ && rookQ.type === 'r' && rookQ.color === color &&
                !this.board[homeRow][1] && !this.board[homeRow][2] && !this.board[homeRow][3] &&
                !this.isSquareAttacked(homeRow, 3, opp) &&
                !this.isSquareAttacked(homeRow, 2, opp)
              ) {
                moves.push({ from: { r, c }, to: { r: homeRow, c: 2 }, piece, castle: 'Q' });
              }
            }
          }
        }
      }
      return moves;
    }

    getLegalMoves(color = this.turn) {
      const pseudo = this.generatePseudoLegalMoves(color);
      const legal = [];
      for (const move of pseudo) {
        const testBoard = this.cloneBoard();
        this.applyMoveToBoard(testBoard, move);
        if (!this.isInCheck(color, testBoard)) legal.push(move);
      }
      return legal;
    }

    getLegalMovesFrom(r, c) {
      return this.getLegalMoves(this.turn).filter((m) => m.from.r === r && m.from.c === c);
    }

    applyMoveToBoard(board, move) {
      const { from, to, piece, promotion, enPassant, castle } = move;
      board[from.r][from.c] = null;
      board[to.r][to.c] = promotion ? { type: promotion, color: piece.color } : { ...piece };
      if (enPassant) board[from.r][to.c] = null;
      if (castle === 'K') {
        board[to.r][5] = board[to.r][7];
        board[to.r][7] = null;
      } else if (castle === 'Q') {
        board[to.r][3] = board[to.r][0];
        board[to.r][0] = null;
      }
    }

    computeSAN(move, allLegalMoves) {
      if (move.castle === 'K') return 'O-O';
      if (move.castle === 'Q') return 'O-O-O';
      let san = '';
      const pType = move.piece.type;
      if (pType !== 'p') {
        san += pType.toUpperCase();
        const ambiguous = allLegalMoves.filter(
          (m) =>
            m !== move &&
            m.piece.type === pType &&
            m.to.r === move.to.r &&
            m.to.c === move.to.c &&
            (m.from.r !== move.from.r || m.from.c !== move.from.c)
        );
        if (ambiguous.length > 0) {
          const sameFile = ambiguous.some((m) => m.from.c === move.from.c);
          const sameRank = ambiguous.some((m) => m.from.r === move.from.r);
          if (!sameFile) san += FILES[move.from.c];
          else if (!sameRank) san += 8 - move.from.r;
          else san += FILES[move.from.c] + (8 - move.from.r);
        }
      } else if (move.captured) {
        san += FILES[move.from.c];
      }
      if (move.captured) san += 'x';
      san += FILES[move.to.c] + (8 - move.to.r);
      if (move.promotion) san += '=' + move.promotion.toUpperCase();
      return san;
    }

    makeMove(move, computeNotation = true) {
      const snapshot = this.getSnapshot();
      let san = '';
      if (computeNotation) {
        const allLegal = this.getLegalMoves(this.turn);
        san = this.computeSAN(move, allLegal);
      }

      this.applyMoveToBoard(this.board, move);

      if (move.piece.type === 'k') {
        if (move.piece.color === 'w') { this.castling.wK = false; this.castling.wQ = false; }
        else { this.castling.bK = false; this.castling.bQ = false; }
      }
      if (move.from.r === 7 && move.from.c === 0) this.castling.wQ = false;
      if (move.from.r === 7 && move.from.c === 7) this.castling.wK = false;
      if (move.from.r === 0 && move.from.c === 0) this.castling.bQ = false;
      if (move.from.r === 0 && move.from.c === 7) this.castling.bK = false;
      if (move.to.r === 7 && move.to.c === 0) this.castling.wQ = false;
      if (move.to.r === 7 && move.to.c === 7) this.castling.wK = false;
      if (move.to.r === 0 && move.to.c === 0) this.castling.bQ = false;
      if (move.to.r === 0 && move.to.c === 7) this.castling.bK = false;

      if (move.doublePush) this.enPassant = { r: (move.from.r + move.to.r) / 2, c: move.from.c };
      else this.enPassant = null;

      if (move.piece.type === 'p' || move.captured) this.halfMoveClock = 0;
      else this.halfMoveClock++;
      if (this.turn === 'b') this.fullMoveNumber++;

      this.turn = this.turn === 'w' ? 'b' : 'w';
      this.recordPosition();

      if (computeNotation && this.isInCheck(this.turn)) {
        const oppMoves = this.getLegalMoves(this.turn);
        san += oppMoves.length === 0 ? '#' : '+';
      }

      this.history.push({ snapshot, move, san });
      return { move, san };
    }

    undoMove() {
      if (this.history.length === 0) return null;
      const last = this.history.pop();
      this.restoreSnapshot(last.snapshot);
      return last;
    }

    isInsufficientMaterial() {
      const pieces = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = this.board[r][c];
          if (p && p.type !== 'k') pieces.push({ ...p, sqColor: (r + c) % 2 });
        }
      }
      if (pieces.length === 0) return true;
      if (pieces.length === 1 && (pieces[0].type === 'n' || pieces[0].type === 'b')) return true;
      if (
        pieces.length === 2 &&
        pieces[0].type === 'b' && pieces[1].type === 'b' &&
        pieces[0].color !== pieces[1].color &&
        pieces[0].sqColor === pieces[1].sqColor
      ) return true;
      return false;
    }

    getGameStatus() {
      const legalMoves = this.getLegalMoves(this.turn);
      const inCheck = this.isInCheck(this.turn);
      if (legalMoves.length === 0) {
        if (inCheck) {
          return { over: true, reason: 'checkmate', winner: this.turn === 'w' ? 'b' : 'w' };
        }
        return { over: true, reason: 'stalemate' };
      }
      if (this.halfMoveClock >= 100) return { over: true, reason: 'fifty-move' };
      if (this.isInsufficientMaterial()) return { over: true, reason: 'insufficient' };
      if ((this.positionCounts[this.getPositionKey()] || 0) >= 3) return { over: true, reason: 'repetition' };
      return { over: false, inCheck, turn: this.turn };
    }

    getCapturedPieces() {
      const capturedByWhite = [];
      const capturedByBlack = [];
      for (const entry of this.history) {
        if (entry.move.captured) {
          if (entry.move.piece.color === 'w') capturedByWhite.push(entry.move.captured.type);
          else capturedByBlack.push(entry.move.captured.type);
        }
      }
      const order = { q: 1, r: 2, b: 3, n: 4, p: 5 };
      capturedByWhite.sort((a, b) => order[a] - order[b]);
      capturedByBlack.sort((a, b) => order[a] - order[b]);

      let wMat = 0;
      let bMat = 0;
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = this.board[r][c];
          if (p) {
            if (p.color === 'w') wMat += PIECE_VALUES[p.type];
            else bMat += PIECE_VALUES[p.type];
          }
        }
      }
      return { capturedByWhite, capturedByBlack, diff: wMat - bMat };
    }

    exportPGN() {
      const status = this.getGameStatus();
      let result = '*';
      if (status.over) {
        if (status.reason === 'checkmate') result = status.winner === 'w' ? '1-0' : '0-1';
        else result = '1/2-1/2';
      }
      const today = new Date().toISOString().slice(0, 10).replace(/-/g, '.');
      const headers = [
        '[Event "Shriradhakrishna Divya Chaturanga"]',
        '[Site "Shriradhakrishna Sarvam"]',
        `[Date "${today}"]`,
        '[White "White"]',
        '[Black "Black"]',
        `[Result "${result}"]`
      ];
      const body = [];
      for (let i = 0; i < this.history.length; i += 2) {
        const n = Math.floor(i / 2) + 1;
        const w = this.history[i] ? this.history[i].san : '';
        const b = this.history[i + 1] ? this.history[i + 1].san : '';
        body.push(b ? `${n}. ${w} ${b}` : `${n}. ${w}`);
      }
      return `${headers.join('\n')}\n\n${body.join(' ')} ${result}`.trim();
    }
  }

  /* =========================================================================
     6. CHESS AI ENGINE (Minimax + Alpha-Beta + Quiescence + PSTs)
     ========================================================================= */
  const AI_WEIGHTS = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
  const PST = {
    p: [
      [0, 0, 0, 0, 0, 0, 0, 0],
      [50, 50, 50, 50, 50, 50, 50, 50],
      [10, 10, 20, 30, 30, 20, 10, 10],
      [5, 5, 10, 25, 25, 10, 5, 5],
      [0, 0, 0, 22, 22, 0, 0, 0],
      [5, -5, -10, 0, 0, -10, -5, 5],
      [5, 10, 10, -20, -20, 10, 10, 5],
      [0, 0, 0, 0, 0, 0, 0, 0]
    ],
    n: [
      [-50, -40, -30, -30, -30, -30, -40, -50],
      [-40, -20, 0, 0, 0, 0, -20, -40],
      [-30, 0, 10, 15, 15, 10, 0, -30],
      [-30, 5, 15, 20, 20, 15, 5, -30],
      [-30, 0, 15, 20, 20, 15, 0, -30],
      [-30, 5, 10, 15, 15, 10, 5, -30],
      [-40, -20, 0, 5, 5, 0, -20, -40],
      [-50, -40, -30, -30, -30, -30, -40, -50]
    ],
    b: [
      [-20, -10, -10, -10, -10, -10, -10, -20],
      [-10, 0, 0, 0, 0, 0, 0, -10],
      [-10, 0, 5, 10, 10, 5, 0, -10],
      [-10, 5, 5, 10, 10, 5, 5, -10],
      [-10, 0, 10, 10, 10, 10, 0, -10],
      [-10, 10, 10, 10, 10, 10, 10, -10],
      [-10, 5, 0, 0, 0, 0, 5, -10],
      [-20, -10, -10, -10, -10, -10, -10, -20]
    ],
    r: [
      [0, 0, 0, 0, 0, 0, 0, 0],
      [5, 10, 10, 10, 10, 10, 10, 5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [0, 0, 0, 5, 5, 0, 0, 0]
    ],
    q: [
      [-20, -10, -10, -5, -5, -10, -10, -20],
      [-10, 0, 0, 0, 0, 0, 0, -10],
      [-10, 0, 5, 5, 5, 5, 0, -10],
      [-5, 0, 5, 5, 5, 5, 0, -5],
      [0, 0, 5, 5, 5, 5, 0, -5],
      [-10, 5, 5, 5, 5, 5, 0, -10],
      [-10, 0, 5, 0, 0, 0, 0, -10],
      [-20, -10, -10, -5, -5, -10, -10, -20]
    ],
    k: [
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-20, -30, -30, -40, -40, -30, -30, -20],
      [-10, -20, -20, -20, -20, -20, -20, -10],
      [20, 20, 0, 0, 0, 0, 20, 20],
      [20, 30, 10, 0, 0, 10, 30, 20]
    ]
  };

  class ChessAI {
    evaluateBoard(engine) {
      let score = 0;
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = engine.board[r][c];
          if (!p) continue;
          const pstRow = p.color === 'w' ? r : 7 - r;
          const val = AI_WEIGHTS[p.type] + PST[p.type][pstRow][c];
          score += p.color === 'w' ? val : -val;
        }
      }
      return score;
    }

    orderMoves(moves) {
      return moves.sort((a, b) => {
        const s = (m) => {
          let v = 0;
          if (m.captured) v += 10 * AI_WEIGHTS[m.captured.type] - AI_WEIGHTS[m.piece.type];
          if (m.promotion) v += AI_WEIGHTS[m.promotion];
          if (m.castle) v += 60;
          return v;
        };
        return s(b) - s(a);
      });
    }

    quiescence(engine, alpha, beta, maximizing, qDepth) {
      const standPat = this.evaluateBoard(engine);
      if (qDepth <= 0) return standPat;
      if (maximizing) {
        if (standPat >= beta) return beta;
        if (alpha < standPat) alpha = standPat;
        const caps = this.orderMoves(engine.getLegalMoves('w').filter((m) => m.captured || m.promotion));
        for (const move of caps) {
          engine.makeMove(move, false);
          const sc = this.quiescence(engine, alpha, beta, false, qDepth - 1);
          engine.undoMove();
          if (sc >= beta) return beta;
          if (sc > alpha) alpha = sc;
        }
        return alpha;
      }
      if (standPat <= alpha) return alpha;
      if (beta > standPat) beta = standPat;
      const caps = this.orderMoves(engine.getLegalMoves('b').filter((m) => m.captured || m.promotion));
      for (const move of caps) {
        engine.makeMove(move, false);
        const sc = this.quiescence(engine, alpha, beta, true, qDepth - 1);
        engine.undoMove();
        if (sc <= alpha) return alpha;
        if (sc < beta) beta = sc;
      }
      return beta;
    }

    minimax(engine, depth, alpha, beta, maximizing, useQ) {
      const color = maximizing ? 'w' : 'b';
      const moves = engine.getLegalMoves(color);
      if (moves.length === 0) {
        if (engine.isInCheck(color)) return maximizing ? (-99999 - depth) : (99999 + depth);
        return 0;
      }
      if (engine.halfMoveClock >= 100 || engine.isInsufficientMaterial()) return 0;
      if (depth === 0) {
        return useQ ? this.quiescence(engine, alpha, beta, maximizing, 2) : this.evaluateBoard(engine);
      }
      const ordered = this.orderMoves(moves);
      if (maximizing) {
        let maxEval = -Infinity;
        for (const move of ordered) {
          engine.makeMove(move, false);
          const ev = this.minimax(engine, depth - 1, alpha, beta, false, useQ);
          engine.undoMove();
          if (ev > maxEval) maxEval = ev;
          if (ev > alpha) alpha = ev;
          if (beta <= alpha) break;
        }
        return maxEval;
      }
      let minEval = Infinity;
      for (const move of ordered) {
        engine.makeMove(move, false);
        const ev = this.minimax(engine, depth - 1, alpha, beta, true, useQ);
        engine.undoMove();
        if (ev < minEval) minEval = ev;
        if (ev < beta) beta = ev;
        if (beta <= alpha) break;
      }
      return minEval;
    }

    findBestMove(engine, difficulty = 'medium') {
      const color = engine.turn;
      const maximizing = color === 'w';
      const moves = this.orderMoves(engine.getLegalMoves(color));
      if (moves.length === 0) return null;

      if (difficulty === 'easy') {
        if (Math.random() < 0.28) return moves[Math.floor(Math.random() * moves.length)];
        const scored = moves.map((move) => {
          engine.makeMove(move, false);
          const score = this.evaluateBoard(engine) + (Math.random() * 90 - 45);
          engine.undoMove();
          return { move, score };
        });
        scored.sort((a, b) => (maximizing ? b.score - a.score : a.score - b.score));
        return scored[Math.floor(Math.random() * Math.min(3, scored.length))].move;
      }

      const depth = difficulty === 'hard' ? 3 : 2;
      const useQ = difficulty === 'hard';
      let bestScore = maximizing ? -Infinity : Infinity;
      let bestMoves = [];
      for (const move of moves) {
        engine.makeMove(move, false);
        const score = this.minimax(engine, depth - 1, -Infinity, Infinity, !maximizing, useQ);
        engine.undoMove();
        if (maximizing) {
          if (score > bestScore) { bestScore = score; bestMoves = [move]; }
          else if (score === bestScore) bestMoves.push(move);
        } else {
          if (score < bestScore) { bestScore = score; bestMoves = [move]; }
          else if (score === bestScore) bestMoves.push(move);
        }
      }
      return bestMoves[Math.floor(Math.random() * bestMoves.length)];
    }
  }

  /* =========================================================================
     7. UI CONTROLLER (Native Sarvam Route: #chess)
     ========================================================================= */
  const engine = new ChessEngine();
  const ai = new ChessAI();
  const audio = new TempleAudioEngine();

  const state = {
    initialized: false,
    mode: 'ai',
    difficulty: 'medium',
    playerColor: 'w',
    flipped: false,
    learningTips: true,
    boardTheme: 'vrindavan',
    pieceFinish: 'royal',
    naamAura: true,
    centerLotus: true,
    focusMode: false,
    selected: null,
    legalMoves: [],
    hintMove: null,
    pendingPromotion: null,
    aiThinking: false,
    aiTimer: null,
    naamIdx: 0,
    naamTimer: null,
    naamTotal: 0,
    naamSession: 0,
    lastNaamText: '',
    lastTip: null,
    shlokaIdx: 0
  };

  function lang() {
    if (global.ShriradhakrishnaI18n && global.ShriradhakrishnaI18n.getLang) return global.ShriradhakrishnaI18n.getLang();
    return 'hi';
  }

  function dict() {
    return TEXT[lang()] || TEXT.hi;
  }

  function esc(str) {
    if (global.ShriradhakrishnaApp && global.ShriradhakrishnaApp.esc) return global.ShriradhakrishnaApp.esc(str);
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toast(msg, type = 'info') {
    if (global.ShriradhakrishnaApp && global.ShriradhakrishnaApp.toast) global.ShriradhakrishnaApp.toast(msg, type);
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREF_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (BOARD_THEMES.some((t) => t.id === p.boardTheme)) state.boardTheme = p.boardTheme;
        if (p.pieceFinish === 'classic' || p.pieceFinish === 'royal') state.pieceFinish = p.pieceFinish;
        if (typeof p.naamAura === 'boolean') state.naamAura = p.naamAura;
        if (typeof p.centerLotus === 'boolean') state.centerLotus = p.centerLotus;
        if (typeof p.learningTips === 'boolean') state.learningTips = p.learningTips;
        if (typeof p.soundEnabled === 'boolean') audio.enabled = p.soundEnabled;
        if (p.difficulty === 'easy' || p.difficulty === 'medium' || p.difficulty === 'hard') state.difficulty = p.difficulty;
        if (p.mode === 'ai' || p.mode === 'pvp') state.mode = p.mode;
        if (p.playerColor === 'w' || p.playerColor === 'b') state.playerColor = p.playerColor;
      }
      const naamSaved = Number(localStorage.getItem(NAAM_KEY) || 0);
      if (Number.isFinite(naamSaved) && naamSaved >= 0) state.naamTotal = Math.floor(naamSaved);
    } catch (_) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({
        boardTheme: state.boardTheme,
        pieceFinish: state.pieceFinish,
        naamAura: state.naamAura,
        centerLotus: state.centerLotus,
        learningTips: state.learningTips,
        soundEnabled: audio.enabled,
        difficulty: state.difficulty,
        mode: state.mode,
        playerColor: state.playerColor
      }));
    } catch (_) {}
  }

  function saveGame() {
    try {
      localStorage.setItem(SAVE_KEY, engine.serialize());
    } catch (_) {}
  }

  function restoreGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        engine.loadSerialized(raw);
        if (state.mode === 'ai') state.flipped = state.playerColor === 'b';
        return engine.history.length > 0;
      }
    } catch (_) {}
    return false;
  }

  function recordNaamSmarana(count = 1) {
    state.naamSession += count;
    state.naamTotal += count;
    state.naamIdx = (state.naamIdx + 1) % NAAM_LIST.length;
    try {
      localStorage.setItem(NAAM_KEY, String(state.naamTotal));
    } catch (_) {}
    updateNaamUI();
  }

  function updateNaamUI() {
    const l = lang();
    const numEl = document.getElementById('chNaamTotal');
    const sessEl = document.getElementById('chNaamSession');
    const cycleEl = document.getElementById('chNaamCycle');
    if (numEl) numEl.textContent = state.naamTotal.toLocaleString('en-IN');
    if (sessEl) sessEl.textContent = String(state.naamSession);
    if (cycleEl) {
      const item = NAAM_LIST[state.naamIdx % NAAM_LIST.length];
      cycleEl.textContent = item[l] || item.hi;
    }
  }

  function startNaamCycle() {
    stopNaamCycle();
    state.naamTimer = setInterval(() => {
      if (!document.getElementById('view-chess')?.classList.contains('active')) return;
      state.naamIdx = (state.naamIdx + 1) % NAAM_LIST.length;
      const cycleEl = document.getElementById('chNaamCycle');
      if (cycleEl) {
        cycleEl.style.opacity = '0';
        setTimeout(() => {
          const item = NAAM_LIST[state.naamIdx % NAAM_LIST.length];
          cycleEl.textContent = item[lang()] || item.hi;
          cycleEl.style.opacity = '1';
        }, 220);
      }
    }, 5200);
  }

  function stopNaamCycle() {
    if (state.naamTimer) {
      clearInterval(state.naamTimer);
      state.naamTimer = null;
    }
  }

  function spawnNaamBlossom(r, c, customText) {
    const layer = document.getElementById('chNaamLayer');
    if (!layer || !state.naamAura) return;
    const vr = state.flipped ? 7 - r : r;
    const vc = state.flipped ? 7 - c : c;
    const xPct = (vc + 0.5) * 12.5;
    const yPct = (vr + 0.5) * 12.5;

    const ripple = document.createElement('div');
    ripple.className = 'ch-move-ripple';
    ripple.style.left = `${xPct}%`;
    ripple.style.top = `${yPct}%`;
    layer.appendChild(ripple);
    setTimeout(() => ripple.remove(), 860);

    const list = FLOAT_NAAMS[lang()] || FLOAT_NAAMS.hi;
    const label = customText || list[state.naamTotal % list.length];
    state.lastNaamText = label;

    const el = document.createElement('div');
    el.className = 'ch-naam-float';
    // Clamp horizontal edge so Devanagari Naam stays readable inside frame
    el.style.left = `${Math.max(18, Math.min(82, xPct))}%`;
    el.style.top = `${Math.max(14, Math.min(86, yPct))}%`;
    el.textContent = label;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1700);
  }

  function setTip(ctx) {
    state.lastTip = ctx;
    updateTipBanner();
  }

  function updateTipBanner() {
    const d = dict();
    const l = lang();
    const titleEl = document.getElementById('chTipTitle');
    const textEl = document.getElementById('chTipText');
    const naamEl = document.getElementById('chTipNaam');
    if (!titleEl || !textEl || !naamEl) return;
    if (!state.learningTips) {
      titleEl.textContent = d.tipsOffTitle;
      textEl.textContent = d.tipsOffText;
      naamEl.textContent = '';
      return;
    }
    const ctx = state.lastTip;
    const naamList = FLOAT_NAAMS[l] || FLOAT_NAAMS.hi;
    const naamByIdx = (idx) => (idx != null ? naamList[idx % naamList.length] : '');
    const rotNaam = (idx) => (idx != null ? (NAAM_LIST[idx % NAAM_LIST.length][l] || NAAM_LIST[idx % NAAM_LIST.length].hi) : d.greeting);

    if (!ctx || ctx.kind === 'default') {
      titleEl.textContent = d.tipsTitle;
      textEl.textContent = d.tipsOnText;
      naamEl.textContent = d.greeting;
    } else if (ctx.kind === 'restored') {
      titleEl.textContent = d.tipsTitle;
      textEl.textContent = d.savedResumed;
      naamEl.textContent = d.greeting;
    } else if (ctx.kind === 'hint') {
      titleEl.textContent = d.hintTitle;
      textEl.textContent = getHintExplanation(ctx.move);
      naamEl.textContent = rotNaam(ctx.naamIdx);
    } else if (ctx.kind === 'piece') {
      const info = d.pieces[ctx.pieceType];
      titleEl.textContent = info.name;
      textEl.textContent = ctx.legalCount > 0 ? `${info.role} ${d.tapHighlighted}` : `${info.role} (${d.noLegalMoves})`;
      naamEl.textContent = rotNaam(ctx.naamIdx);
    } else if (ctx.kind === 'checkmate') {
      titleEl.textContent = getStatusMessage(ctx.status);
      textEl.textContent = d.checkmateTip;
      naamEl.textContent = `${d.greeting} · ${naamByIdx(ctx.naamTotal)}`;
    } else if (ctx.kind === 'draw') {
      titleEl.textContent = getStatusMessage(ctx.status);
      textEl.textContent = d.stalemateTip;
      naamEl.textContent = d.greeting;
    } else if (ctx.kind === 'check') {
      titleEl.textContent = d.checkBadge;
      textEl.textContent = d.checkTip;
      naamEl.textContent = `${naamByIdx(ctx.naamTotal)} · ${d.greeting}`;
    } else if (ctx.kind === 'castle') {
      titleEl.textContent = d.tipsTitle;
      textEl.textContent = d.castleTip;
      naamEl.textContent = naamByIdx(ctx.naamTotal);
    } else if (ctx.kind === 'ep') {
      titleEl.textContent = d.tipsTitle;
      textEl.textContent = d.epTip;
      naamEl.textContent = naamByIdx(ctx.naamTotal);
    } else if (ctx.kind === 'promo') {
      titleEl.textContent = d.promoTitle;
      textEl.textContent = `${d.promoTip} ${d.pieces[ctx.move.promotion].short}`;
      naamEl.textContent = `${d.greeting} · ${naamByIdx(ctx.naamTotal)}`;
    } else if (ctx.kind === 'move') {
      titleEl.textContent = d.tipsTitle;
      textEl.textContent = `${d.pieces[ctx.move.piece.type].short} → ${FILES[ctx.move.to.c]}${8 - ctx.move.to.r}`;
      naamEl.textContent = naamByIdx(ctx.naamTotal);
    }
  }

  function isHumanTurn() {
    if (state.mode === 'pvp') return true;
    return engine.turn === state.playerColor;
  }

  function clearSelection() {
    state.selected = null;
    state.legalMoves = [];
  }

  function getStatusMessage(status) {
    const d = dict();
    if (status.over) {
      if (status.reason === 'checkmate') return status.winner === 'w' ? d.checkmateWhite : d.checkmateBlack;
      if (status.reason === 'stalemate') return d.stalemate;
      if (status.reason === 'fifty-move') return d.fiftyMove;
      if (status.reason === 'insufficient') return d.insufficient;
      return d.repetition;
    }
    return engine.turn === 'w' ? d.whiteToMove : d.blackToMove;
  }

  function getHintExplanation(move) {
    const d = dict();
    const pName = d.pieces[move.piece.type].short;
    const dest = FILES[move.to.c] + (8 - move.to.r);
    if (engine.isInCheck(engine.turn)) {
      return d.hintEscape.replace('{p}', pName).replace('{d}', dest);
    }
    if (move.castle) {
      return d.hintCastle.replace('{c}', move.castle === 'K' ? 'O-O' : 'O-O-O');
    }
    if (move.promotion) {
      return d.hintPromo.replace('{d}', dest).replace('{p}', d.pieces[move.promotion].short);
    }
    if (move.captured) {
      return d.hintCap.replace('{p}', pName).replace('{d}', dest).replace('{c}', d.pieces[move.captured.type].short);
    }
    if ((move.to.r === 3 || move.to.r === 4) && (move.to.c === 3 || move.to.c === 4)) {
      return d.hintCenter.replace('{p}', pName).replace('{d}', dest);
    }
    if ((move.piece.type === 'n' || move.piece.type === 'b') && (move.from.r === 0 || move.from.r === 7)) {
      return d.hintDev.replace('{p}', pName).replace('{d}', dest);
    }
    return d.hintPos.replace('{p}', pName).replace('{d}', dest);
  }

  function executeMove(move) {
    const d = dict();
    state.hintMove = null;
    clearSelection();
    engine.makeMove(move, true);
    recordNaamSmarana(1);
    saveGame();

    const status = engine.getGameStatus();
    const naamList = FLOAT_NAAMS[lang()] || FLOAT_NAAMS.hi;
    const curNaam = naamList[state.naamTotal % naamList.length];

    if (status.over) {
      audio.play('gameover');
      state.shlokaIdx = (state.shlokaIdx + 1) % SHLOKAS.length;
      if (status.reason === 'checkmate') {
        setTip({ kind: 'checkmate', status, naamTotal: state.naamTotal });
        spawnNaamBlossom(move.to.r, move.to.c, d.greeting);
      } else {
        setTip({ kind: 'draw', status });
        spawnNaamBlossom(move.to.r, move.to.c, curNaam);
      }
    } else if (status.inCheck) {
      audio.play('check');
      setTip({ kind: 'check', naamTotal: state.naamTotal });
      spawnNaamBlossom(move.to.r, move.to.c, curNaam);
    } else if (move.castle) {
      audio.play('chime');
      setTip({ kind: 'castle', naamTotal: state.naamTotal });
      spawnNaamBlossom(move.to.r, move.to.c, curNaam);
    } else if (move.enPassant) {
      audio.play('capture');
      setTip({ kind: 'ep', naamTotal: state.naamTotal });
      spawnNaamBlossom(move.to.r, move.to.c, curNaam);
    } else if (move.promotion) {
      audio.play('chime');
      setTip({ kind: 'promo', move, naamTotal: state.naamTotal });
      spawnNaamBlossom(move.to.r, move.to.c, d.greeting);
    } else if (move.captured) {
      audio.play('capture');
      spawnNaamBlossom(move.to.r, move.to.c, curNaam);
      setTip({ kind: 'move', move, naamTotal: state.naamTotal });
    } else {
      audio.play('move');
      spawnNaamBlossom(move.to.r, move.to.c, curNaam);
      setTip({ kind: 'move', move, naamTotal: state.naamTotal });
    }

    renderDynamic();
    maybeTriggerAI();
  }

  function maybeTriggerAI() {
    const status = engine.getGameStatus();
    if (status.over) return;
    if (state.mode === 'ai' && engine.turn !== state.playerColor) {
      state.aiThinking = true;
      updatePlayerBars();
      updateControls();
      state.aiTimer = setTimeout(() => {
        const bestMove = ai.findBestMove(engine, state.difficulty);
        state.aiThinking = false;
        if (bestMove) executeMove(bestMove);
        else renderDynamic();
      }, 240);
    }
  }

  function startNewGame(announce = true) {
    if (state.aiTimer) clearTimeout(state.aiTimer);
    state.aiThinking = false;
    state.hintMove = null;
    state.pendingPromotion = null;
    state.naamSession = 0;
    state.shlokaIdx = (state.shlokaIdx + 1) % SHLOKAS.length;
    const promo = document.getElementById('chPromoModal');
    if (promo) promo.classList.add('hidden');
    clearSelection();
    engine.reset();
    saveGame();
    if (state.mode === 'ai') state.flipped = state.playerColor === 'b';
    const d = dict();
    setTip({ kind: 'default' });
    if (announce) toast(d.newMatchStarted, 'success');
    renderDynamic();
    maybeTriggerAI();
  }

  function handleSquareClick(r, c) {
    if (state.aiThinking || state.pendingPromotion) return;
    const status = engine.getGameStatus();
    if (status.over || !isHumanTurn()) return;

    if (state.selected) {
      if (state.selected.r === r && state.selected.c === c) {
        clearSelection();
        renderBoard();
        return;
      }
      const matching = state.legalMoves.filter(
        (m) => m.from.r === state.selected.r && m.from.c === state.selected.c && m.to.r === r && m.to.c === c
      );
      if (matching.length > 0) {
        if (matching.length > 1 && matching[0].promotion) {
          state.pendingPromotion = matching;
          showPromotionModal(matching[0].piece.color);
          return;
        }
        executeMove(matching[0]);
        return;
      }
    }

    const piece = engine.board[r][c];
    if (piece && piece.color === engine.turn) {
      state.selected = { r, c };
      state.legalMoves = engine.getLegalMovesFrom(r, c);
      setTip({ kind: 'piece', pieceType: piece.type, legalCount: state.legalMoves.length, naamIdx: state.naamIdx });
      renderBoard();
    } else {
      clearSelection();
      renderBoard();
    }
  }

  function showPromotionModal(color) {
    const modal = document.getElementById('chPromoModal');
    const grid = document.getElementById('chPromoChoices');
    if (!modal || !grid) return;
    grid.innerHTML = '';
    ['q', 'r', 'b', 'n'].forEach((type) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ch-promo-btn';
      btn.setAttribute('aria-label', dict().pieces[type].short);
      btn.innerHTML = getPieceSvg(color, type, state.pieceFinish);
      btn.addEventListener('click', () => {
        const chosen = state.pendingPromotion && state.pendingPromotion.find((m) => m.promotion === type);
        modal.classList.add('hidden');
        state.pendingPromotion = null;
        if (chosen) executeMove(chosen);
      });
      grid.appendChild(btn);
    });
    modal.classList.remove('hidden');
  }

  function openRulesModal() {
    const d = dict();
    const pieceKeys = ['k', 'q', 'r', 'b', 'n', 'p'];
    const bodyHtml = `
      <div class="ch-rules-section">
        <h3 class="ch-rules-heading">${esc(d.rulesSec1)}</h3>
        <div class="ch-rules-grid">
          ${pieceKeys.map((k) => `
            <div class="ch-rules-item">
              <strong>${getPieceSvg('w', k, state.pieceFinish)} ${esc(d.pieces[k].name)}</strong>
              <div>${esc(d.pieces[k].role)}</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="ch-rules-section">
        <h3 class="ch-rules-heading">${esc(d.rulesSec2)}</h3>
        <ul class="ch-rules-list">
          <li>${esc(d.castleRule)}</li>
          <li>${esc(d.epRule)}</li>
          <li>${esc(d.promoRule)}</li>
        </ul>
      </div>
      <div class="ch-rules-section">
        <h3 class="ch-rules-heading">${esc(d.rulesSec3)}</h3>
        <ul class="ch-rules-list">
          <li>${esc(d.checkRule)}</li>
          <li>${esc(d.drawRule)}</li>
        </ul>
      </div>
      <div class="ch-rules-section">
        <h3 class="ch-rules-heading">${esc(d.rulesSec4)}</h3>
        <ul class="ch-rules-list">
          <li>${esc(d.strat1)}</li>
          <li>${esc(d.strat2)}</li>
          <li>${esc(d.strat3)}</li>
          <li>${esc(d.strat4)}</li>
        </ul>
      </div>
    `;
    if (global.ShriradhakrishnaApp && global.ShriradhakrishnaApp.openModal) {
      global.ShriradhakrishnaApp.openModal({
        title: d.rulesTitle,
        bodyHtml,
        large: true,
        footerHtml: `<button type="button" class="btn btn-primary btn-sm" id="chRulesCloseBtn">${esc(d.close)}</button>`,
        onMount: () => {
          const btn = document.getElementById('chRulesCloseBtn');
          if (btn) btn.addEventListener('click', () => global.ShriradhakrishnaApp.closeModal());
        }
      });
    }
  }

  function renderBoard() {
    const boardEl = document.getElementById('chBoard');
    if (!boardEl) return;
    boardEl.innerHTML = '';

    const lastEntry = engine.history[engine.history.length - 1];
    const lastMove = lastEntry ? lastEntry.move : null;
    const inCheck = engine.isInCheck(engine.turn);
    const kingPos = inCheck ? engine.findKing(engine.turn) : null;

    const lotusEl = document.getElementById('chLotusWatermark');
    if (lotusEl) lotusEl.classList.toggle('hidden', !state.centerLotus);

    for (let vr = 0; vr < 8; vr++) {
      for (let vc = 0; vc < 8; vc++) {
        const r = state.flipped ? 7 - vr : vr;
        const c = state.flipped ? 7 - vc : vc;
        const isLight = (r + c) % 2 === 0;

        const sq = document.createElement('button');
        sq.type = 'button';
        sq.className = `ch-sq ${isLight ? 'light' : 'dark'}`;
        sq.dataset.r = String(r);
        sq.dataset.c = String(c);
        const sqLabel = FILES[c] + (8 - r);
        const piece = engine.board[r][c];
        sq.setAttribute('aria-label', piece ? `${sqLabel} ${piece.color === 'w' ? 'White' : 'Black'} ${dict().pieces[piece.type].short}` : sqLabel);

        if (lastMove && ((lastMove.from.r === r && lastMove.from.c === c) || (lastMove.to.r === r && lastMove.to.c === c))) {
          sq.classList.add('last-move');
        }
        if (state.selected && state.selected.r === r && state.selected.c === c) {
          sq.classList.add('selected');
        }
        if (state.hintMove && ((state.hintMove.from.r === r && state.hintMove.from.c === c) || (state.hintMove.to.r === r && state.hintMove.to.c === c))) {
          sq.classList.add('hint-sq');
        }
        if (kingPos && kingPos.r === r && kingPos.c === c) {
          sq.classList.add('in-check');
        }

        if (vc === 0) {
          const rankLbl = document.createElement('span');
          rankLbl.className = 'ch-coord-rank';
          rankLbl.textContent = String(8 - r);
          sq.appendChild(rankLbl);
        }
        if (vr === 7) {
          const fileLbl = document.createElement('span');
          fileLbl.className = 'ch-coord-file';
          fileLbl.textContent = FILES[c];
          sq.appendChild(fileLbl);
        }

        const legalTarget = state.legalMoves.find((m) => m.to.r === r && m.to.c === c);
        if (legalTarget) {
          const ind = document.createElement('span');
          ind.className = legalTarget.captured ? 'ch-capture-ring' : 'ch-move-dot';
          sq.appendChild(ind);
        }

        if (piece) {
          const wrap = document.createElement('span');
          wrap.className = 'ch-piece-wrap';
          wrap.innerHTML = getPieceSvg(piece.color, piece.type, state.pieceFinish);
          sq.appendChild(wrap);
        }

        sq.addEventListener('click', () => handleSquareClick(r, c));
        boardEl.appendChild(sq);
      }
    }

    const svg = document.getElementById('chHintSvg');
    const line = document.getElementById('chHintLine');
    if (svg && line) {
      if (state.hintMove) {
        const toV = (r, c) => ({ vr: state.flipped ? 7 - r : r, vc: state.flipped ? 7 - c : c });
        const f = toV(state.hintMove.from.r, state.hintMove.from.c);
        const t = toV(state.hintMove.to.r, state.hintMove.to.c);
        line.setAttribute('x1', String(f.vc * 100 + 50));
        line.setAttribute('y1', String(f.vr * 100 + 50));
        line.setAttribute('x2', String(t.vc * 100 + 50));
        line.setAttribute('y2', String(t.vr * 100 + 50));
        svg.classList.remove('ch-hidden');
      } else {
        svg.classList.add('ch-hidden');
      }
    }
  }

  function updateStatusBanner() {
    const d = dict();
    const status = engine.getGameStatus();
    const dot = document.getElementById('chTurnDot');
    const txt = document.getElementById('chStatusText');
    const badge = document.getElementById('chStatusBadge');
    const shlokaEl = document.getElementById('chShlokaStrip');
    if (!dot || !txt || !badge) return;

    txt.textContent = getStatusMessage(status);
    badge.className = 'ch-status-badge ch-hidden';

    if (status.over) {
      dot.className = 'ch-turn-dot over';
      badge.textContent = d.gameOverBadge;
      badge.className = 'ch-status-badge over';
    } else {
      dot.className = engine.turn === 'w' ? 'ch-turn-dot white' : 'ch-turn-dot black';
      if (status.inCheck) {
        badge.textContent = d.checkBadge;
        badge.className = 'ch-status-badge check';
      }
    }
    if (shlokaEl) {
      const sh = SHLOKAS[state.shlokaIdx % SHLOKAS.length];
      shlokaEl.textContent = sh[lang()] || sh.hi;
    }
  }

  function updatePlayerBars() {
    const d = dict();
    const topColor = state.flipped ? 'w' : 'b';
    const bottomColor = state.flipped ? 'b' : 'w';
    const { capturedByWhite, capturedByBlack, diff } = engine.getCapturedPieces();
    const status = engine.getGameStatus();

    const diffLabel = state.difficulty === 'easy' ? d.diffEasy : (state.difficulty === 'hard' ? d.diffHard : d.diffMedium);
    const getName = (c) => {
      if (state.mode === 'pvp') return c === 'w' ? d.p1 : d.p2;
      return c === state.playerColor ? `${d.you} (${c === 'w' ? d.sideWhite : d.sideBlack})` : `${d.ai} · ${diffLabel}`;
    };

    const topBar = document.getElementById('chTopBar');
    const botBar = document.getElementById('chBottomBar');
    if (topBar) topBar.classList.toggle('active-turn', !status.over && engine.turn === topColor);
    if (botBar) botBar.classList.toggle('active-turn', !status.over && engine.turn === bottomColor);

    const topName = document.getElementById('chTopName');
    const botName = document.getElementById('chBottomName');
    if (topName) topName.textContent = getName(topColor);
    if (botName) botName.textContent = getName(bottomColor);

    const topAv = document.getElementById('chTopAvatar');
    const botAv = document.getElementById('chBottomAvatar');
    if (topAv) {
      topAv.className = `ch-avatar ${topColor === 'w' ? 'white' : 'black'}`;
      topAv.innerHTML = getPieceSvg(topColor, 'k', state.pieceFinish);
    }
    if (botAv) {
      botAv.className = `ch-avatar ${bottomColor === 'w' ? 'white' : 'black'}`;
      botAv.innerHTML = getPieceSvg(bottomColor, 'k', state.pieceFinish);
    }

    const aiColor = state.playerColor === 'w' ? 'b' : 'w';
    const topTh = document.getElementById('chTopThinking');
    const botTh = document.getElementById('chBottomThinking');
    if (topTh) topTh.classList.toggle('ch-hidden', !(state.aiThinking && topColor === aiColor));
    if (botTh) botTh.classList.toggle('ch-hidden', !(state.aiThinking && bottomColor === aiColor));

    const drawCaps = (id, list, capColor) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = list.map((t) => `<span class="ch-cap-mini">${getPieceSvg(capColor, t, state.pieceFinish)}</span>`).join('');
    };
    drawCaps('chTopCaptured', topColor === 'w' ? capturedByWhite : capturedByBlack, topColor === 'w' ? 'b' : 'w');
    drawCaps('chBottomCaptured', bottomColor === 'w' ? capturedByWhite : capturedByBlack, bottomColor === 'w' ? 'b' : 'w');

    const topAdv = document.getElementById('chTopAdv');
    const botAdv = document.getElementById('chBottomAdv');
    const topScore = topColor === 'w' ? diff : -diff;
    const botScore = bottomColor === 'w' ? diff : -diff;
    if (topAdv) {
      topAdv.textContent = `+${topScore}`;
      topAdv.classList.toggle('ch-hidden', topScore <= 0);
    }
    if (botAdv) {
      botAdv.textContent = `+${botScore}`;
      botAdv.classList.toggle('ch-hidden', botScore <= 0);
    }
  }

  function renderMoveHistory() {
    const d = dict();
    const box = document.getElementById('chMoveHistory');
    const countEl = document.getElementById('chMoveCount');
    if (!box || !countEl) return;

    const total = engine.history.length;
    countEl.textContent = `${total} ${total === 1 ? d.ply : d.plies}`;
    if (total === 0) {
      box.innerHTML = `<div class="ch-history-empty">${esc(d.movesEmpty)}</div>`;
      return;
    }
    let html = '<div class="ch-move-grid">';
    for (let i = 0; i < total; i += 2) {
      const n = Math.floor(i / 2) + 1;
      const w = engine.history[i] ? engine.history[i].san : '';
      const b = engine.history[i + 1] ? engine.history[i + 1].san : '';
      html += `
        <div class="ch-move-num">${n}.</div>
        <div class="ch-move-cell ${i === total - 1 ? 'latest' : ''}">${esc(w)}</div>
        <div class="ch-move-cell ${i + 1 === total - 1 ? 'latest' : ''}">${esc(b)}</div>
      `;
    }
    html += '</div>';
    box.innerHTML = html;
    box.scrollTop = box.scrollHeight;
  }

  function updateControls() {
    const d = dict();
    const status = engine.getGameStatus();
    const undoBtn = document.getElementById('chUndoBtn');
    const hintBtn = document.getElementById('chHintBtn');
    const diffGrp = document.getElementById('chDiffGroup');
    const diffSel = document.getElementById('chSelectDiff');
    const sideRow = document.getElementById('chSideRow');
    if (undoBtn) undoBtn.disabled = engine.history.length === 0 || state.aiThinking;
    if (hintBtn) hintBtn.disabled = status.over || state.aiThinking || !isHumanTurn();
    if (diffGrp) diffGrp.classList.toggle('disabled', state.mode === 'pvp');
    if (diffSel) diffSel.disabled = state.mode === 'pvp';
    if (sideRow) sideRow.classList.toggle('ch-hidden', state.mode === 'pvp');

    const key = state.mode === 'pvp' ? 'pvp' : state.difficulty;
    const info = d.diffInfo[key];
    const dt = document.getElementById('chDiffTitle');
    const db = document.getElementById('chDiffBadge');
    const dd = document.getElementById('chDiffDesc');
    if (dt) dt.textContent = info.title;
    if (db) db.textContent = info.badge;
    if (dd) dd.textContent = info.desc;
  }

  function renderDynamic() {
    renderBoard();
    updateStatusBanner();
    updatePlayerBars();
    renderMoveHistory();
    updateControls();
    updateTipBanner();
    updateNaamUI();
  }

  function setFocusMode(enabled) {
    state.focusMode = Boolean(enabled);
    document.body.classList.toggle('ch-focus-mode', state.focusMode);
    const btn = document.getElementById('chFocusBtn');
    if (btn) {
      const d = dict();
      btn.classList.toggle('active', state.focusMode);
      btn.innerHTML = `${state.focusMode ? UI_ICONS.compress : UI_ICONS.expand}<span>${esc(state.focusMode ? d.focusExit : d.focusEnter)}</span>`;
    }
  }

  function render() {
    const panel = document.getElementById('view-chess');
    if (!panel) return;

    if (!state.initialized) {
      loadPrefs();
      const restored = restoreGame();
      state.initialized = true;
      if (restored) {
        setTip({ kind: 'restored' });
      }
    }

    const d = dict();
    const l = lang();
    const curNaam = NAAM_LIST[state.naamIdx % NAAM_LIST.length];

    panel.innerHTML = `
      <div class="ch-root" id="chRoot" data-board-theme="${esc(state.boardTheme)}">
        <!-- Sacred Invocation Strip -->
        <header class="ch-invocation-bar">
          <div class="ch-inv-left">
            <img src="./assets/icons/shriradhakrishna-chaturanga-icon.svg" alt="${esc(d.title)}" class="ch-inv-icon" width="44" height="44">
            <div class="ch-inv-text">
              <div class="ch-inv-greeting">${esc(d.greeting)}</div>
              <h1 class="ch-inv-title">${esc(d.title)}</h1>
              <div class="ch-inv-mantra">
                <span>${esc(d.subtitle)}</span>
                <span>·</span>
                <span class="ch-naam-cycle" id="chNaamCycle">${esc(curNaam[l] || curNaam.hi)}</span>
              </div>
            </div>
          </div>

          <div class="ch-inv-right">
            <button type="button" class="ch-naam-counter-pill" id="chNaamBellBtn" title="${esc(d.naamSessionTip)}">
              ${UI_ICONS.bell}
              <span>${esc(d.naamCounter)}:</span>
              <span class="ch-naam-num" id="chNaamTotal">${state.naamTotal.toLocaleString('en-IN')}</span>
              <span style="opacity:0.75;">(<span id="chNaamSession">${state.naamSession}</span>)</span>
            </button>
            <button type="button" class="ch-inv-btn ${audio.naadOn ? 'active' : ''}" id="chNaadBtn" title="${esc(d.naadTitle)}" aria-pressed="${audio.naadOn}">
              ${UI_ICONS.naad}
              <span>${esc(d.naadLabel)}</span>
            </button>
            <button type="button" class="ch-inv-btn" id="chRulesBtn">
              ${UI_ICONS.book}
              <span>${esc(d.rulesBtn)}</span>
            </button>
            <button type="button" class="ch-inv-btn ${audio.enabled ? 'active' : ''}" id="chSoundBtn" title="${esc(d.soundTitle)}" aria-label="${esc(d.soundTitle)}" aria-pressed="${audio.enabled}">
              ${audio.enabled ? UI_ICONS.soundOn : UI_ICONS.soundOff}
            </button>
            <button type="button" class="ch-inv-btn ${state.focusMode ? 'active' : ''}" id="chFocusBtn" aria-pressed="${state.focusMode}">
              ${state.focusMode ? UI_ICONS.compress : UI_ICONS.expand}
              <span>${esc(state.focusMode ? d.focusExit : d.focusEnter)}</span>
            </button>
          </div>
        </header>

        <!-- Two-Column Play Stage -->
        <div class="ch-stage">
          <!-- Left: Player Bars, Engraved Sacred Board & Contemplation Banner -->
          <section class="ch-board-col">
            <div class="ch-player-bar" id="chTopBar">
              <div class="ch-player-info">
                <span class="ch-avatar black" id="chTopAvatar"></span>
                <div class="ch-player-meta">
                  <div class="ch-player-name-row">
                    <span class="ch-player-name" id="chTopName"></span>
                    <span class="ch-thinking-pill ch-hidden" id="chTopThinking">
                      ${esc(d.thinking)} <span class="ch-dot"></span><span class="ch-dot"></span><span class="ch-dot"></span>
                    </span>
                  </div>
                  <div class="ch-captured-row" id="chTopCaptured"></div>
                </div>
              </div>
              <span class="ch-adv-badge ch-hidden" id="chTopAdv"></span>
            </div>

            <!-- Engraved Sacred Frame -->
            <div class="ch-board-frame">
              <span class="ch-corner-lotus tl" aria-hidden="true">${UI_ICONS.lotus}</span>
              <span class="ch-corner-lotus tr" aria-hidden="true">${UI_ICONS.lotus}</span>
              <span class="ch-corner-lotus bl" aria-hidden="true">${UI_ICONS.lotus}</span>
              <span class="ch-corner-lotus br" aria-hidden="true">${UI_ICONS.lotus}</span>
              <span class="ch-frame-label ch-frame-top" aria-hidden="true">${esc(d.frameBorder)}</span>
              <span class="ch-frame-label ch-frame-bottom" aria-hidden="true">${esc(d.frameBorder)}</span>
              <span class="ch-frame-label ch-frame-left" aria-hidden="true">${esc(d.frameBorder)}</span>
              <span class="ch-frame-label ch-frame-right" aria-hidden="true">${esc(d.frameBorder)}</span>

              <div class="ch-board-wrapper">
                <div class="ch-board" id="chBoard" role="grid" aria-label="${esc(d.title)}"></div>

                <!-- Gentle Sacred Center Lotus Watermark -->
                <div class="ch-lotus-watermark ${state.centerLotus ? '' : 'hidden'}" id="chLotusWatermark" aria-hidden="true">
                  ${UI_ICONS.lotusBig}
                </div>

                <!-- Hint SVG Arrow Overlay -->
                <svg id="chHintSvg" class="ch-hint-arrow ch-hidden" viewBox="0 0 800 800" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <marker id="chHintHead" markerWidth="4" markerHeight="4" refX="2.5" refY="2" orient="auto">
                      <polygon points="0 0, 4 2, 0 4" fill="rgba(244, 201, 93, 0.95)" />
                    </marker>
                  </defs>
                  <line id="chHintLine" x1="0" y1="0" x2="0" y2="0" stroke="rgba(244, 201, 93, 0.9)" stroke-width="18" stroke-linecap="round" marker-end="url(#chHintHead)" />
                </svg>

                <!-- Floating Naam-Smarana Blossom Layer -->
                <div class="ch-naam-layer" id="chNaamLayer" aria-hidden="true"></div>

                <!-- Pawn Promotion Modal -->
                <div id="chPromoModal" class="ch-promo-overlay hidden" role="dialog" aria-modal="true" aria-label="${esc(d.promoTitle)}">
                  <div class="ch-promo-card">
                    <h3 class="ch-promo-title">${esc(d.promoTitle)}</h3>
                    <p class="ch-promo-sub">${esc(d.promoSub)}</p>
                    <div class="ch-promo-grid" id="chPromoChoices"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="ch-player-bar" id="chBottomBar">
              <div class="ch-player-info">
                <span class="ch-avatar white" id="chBottomAvatar"></span>
                <div class="ch-player-meta">
                  <div class="ch-player-name-row">
                    <span class="ch-player-name" id="chBottomName"></span>
                    <span class="ch-thinking-pill ch-hidden" id="chBottomThinking">
                      ${esc(d.thinking)} <span class="ch-dot"></span><span class="ch-dot"></span><span class="ch-dot"></span>
                    </span>
                  </div>
                  <div class="ch-captured-row" id="chBottomCaptured"></div>
                </div>
              </div>
              <span class="ch-adv-badge ch-hidden" id="chBottomAdv"></span>
            </div>

            <!-- Live Learning & Naam Reflection Banner -->
            <div class="ch-learning-banner">
              <div class="ch-learning-head">
                <div class="ch-learning-title-wrap">
                  ${UI_ICONS.sparkles}
                  <span class="ch-learning-title" id="chTipTitle">${esc(d.tipsTitle)}</span>
                </div>
                <label class="ch-toggle-label">
                  <input type="checkbox" id="chTipToggle" ${state.learningTips ? 'checked' : ''}>
                  <span>${esc(d.tipsToggle)}</span>
                </label>
              </div>
              <p class="ch-learning-text" id="chTipText">${esc(d.tipsOnText)}</p>
              <div class="ch-learning-naam" id="chTipNaam">${esc(d.greeting)}</div>
            </div>
          </section>

          <!-- Right: Status, Controls, Sacred Themes & Leela Move Scroll -->
          <aside class="ch-side-col">
            <div class="ch-card">
              <div class="ch-status-banner">
                <div class="ch-status-left">
                  <span class="ch-turn-dot white" id="chTurnDot"></span>
                  <span id="chStatusText"></span>
                </div>
                <span class="ch-status-badge ch-hidden" id="chStatusBadge"></span>
              </div>
              <div class="ch-shloka-strip" id="chShlokaStrip"></div>
            </div>

            <div class="ch-card ch-controls">
              <div class="ch-select-grid">
                <div class="ch-field">
                  <label class="ch-field-label" for="chSelectMode">${esc(d.modeLabel)}</label>
                  <select class="ch-select" id="chSelectMode">
                    <option value="ai" ${state.mode === 'ai' ? 'selected' : ''}>${esc(d.modeAi)}</option>
                    <option value="pvp" ${state.mode === 'pvp' ? 'selected' : ''}>${esc(d.modePvp)}</option>
                  </select>
                </div>
                <div class="ch-field" id="chDiffGroup">
                  <label class="ch-field-label" for="chSelectDiff">${esc(d.diffLabel)}</label>
                  <select class="ch-select" id="chSelectDiff">
                    <option value="easy" ${state.difficulty === 'easy' ? 'selected' : ''}>${esc(d.diffEasy)}</option>
                    <option value="medium" ${state.difficulty === 'medium' ? 'selected' : ''}>${esc(d.diffMedium)}</option>
                    <option value="hard" ${state.difficulty === 'hard' ? 'selected' : ''}>${esc(d.diffHard)}</option>
                  </select>
                </div>
              </div>

              <div class="ch-diff-card">
                <div class="ch-diff-head">
                  <span class="ch-diff-title" id="chDiffTitle"></span>
                  <span class="ch-diff-badge" id="chDiffBadge"></span>
                </div>
                <p class="ch-diff-desc" id="chDiffDesc"></p>
              </div>

              <div class="ch-side-row" id="chSideRow">
                <span class="ch-field-label">${esc(d.playAs)}</span>
                <div class="ch-side-btns">
                  <button type="button" class="ch-side-btn ${state.playerColor === 'w' ? 'active' : ''}" id="chSideW">${esc(d.sideWhite)}</button>
                  <button type="button" class="ch-side-btn ${state.playerColor === 'b' ? 'active' : ''}" id="chSideB">${esc(d.sideBlack)}</button>
                </div>
              </div>

              <div class="ch-action-grid">
                <button type="button" class="ch-action-btn primary" id="chNewBtn">${UI_ICONS.plus}<span>${esc(d.newGame)}</span></button>
                <button type="button" class="ch-action-btn" id="chUndoBtn">${UI_ICONS.undo}<span>${esc(d.undo)}</span></button>
                <button type="button" class="ch-action-btn emerald" id="chHintBtn">${UI_ICONS.hint}<span>${esc(d.hint)}</span></button>
                <button type="button" class="ch-action-btn" id="chFlipBtn">${UI_ICONS.flip}<span>${esc(d.flip)}</span></button>
              </div>

              <!-- Sacred Board Themes -->
              <div class="ch-field">
                <span class="ch-field-label">${esc(d.boardThemeLabel)}</span>
                <div class="ch-theme-row">
                  ${BOARD_THEMES.map((th) => `
                    <button type="button" class="ch-swatch-btn ${state.boardTheme === th.id ? 'active' : ''}" data-board-th="${th.id}">
                      <span class="ch-swatch-pair">
                        <span style="background:${th.light};"></span>
                        <span style="background:${th.dark};"></span>
                      </span>
                      <span>${esc(th[l] || th.hi)}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <!-- Sacred Aura / Lotus / Royal Finish Toggles -->
              <div class="ch-sacred-toggles">
                <button type="button" class="ch-pill-toggle ${state.naamAura ? 'active' : ''}" id="chAuraBtn" aria-pressed="${state.naamAura}">
                  ${UI_ICONS.sparkles}<span>${esc(d.auraLabel)}</span>
                </button>
                <button type="button" class="ch-pill-toggle ${state.centerLotus ? 'active' : ''}" id="chLotusBtn" aria-pressed="${state.centerLotus}">
                  ${UI_ICONS.lotus}<span>${esc(d.lotusLabel)}</span>
                </button>
                <button type="button" class="ch-pill-toggle ${state.pieceFinish === 'royal' ? 'active' : ''}" id="chFinishBtn" aria-pressed="${state.pieceFinish === 'royal'}">
                  ${UI_ICONS.bell}<span>${esc(d.finishLabel)}</span>
                </button>
              </div>
            </div>

            <!-- Move History (Leela Scroll) -->
            <div class="ch-card">
              <div class="ch-history-head">
                <span class="ch-history-title">${esc(d.moveHistory)}</span>
                <div style="display:flex;align-items:center;gap:0.38rem;">
                  <span class="field-hint" id="chMoveCount">0</span>
                  <button type="button" class="btn btn-sm" id="chCopyPgnBtn" title="${esc(d.copyPgn)}">${UI_ICONS.copy}</button>
                  <button type="button" class="btn btn-sm" id="chSavePgnBtn" title="${esc(d.exportPgn)}">${UI_ICONS.download}</button>
                </div>
              </div>
              <div class="ch-history-box" id="chMoveHistory"></div>
            </div>
          </aside>
        </div>
      </div>
    `;

    bindEvents(panel);
    renderDynamic();
    startNaamCycle();
  }

  function bindEvents(panel) {
    const root = document.getElementById('chRoot');

    document.getElementById('chNaamBellBtn')?.addEventListener('click', () => {
      recordNaamSmarana(1);
      audio.play('chime');
      const cur = (FLOAT_NAAMS[lang()] || FLOAT_NAAMS.hi)[state.naamTotal % (FLOAT_NAAMS[lang()] || FLOAT_NAAMS.hi).length];
      spawnNaamBlossom(3, 3, cur);
    });

    document.getElementById('chNaadBtn')?.addEventListener('click', (e) => {
      const next = !audio.naadOn;
      audio.setNaad(next);
      e.currentTarget.classList.toggle('active', next);
      e.currentTarget.setAttribute('aria-pressed', String(next));
    });

    document.getElementById('chSoundBtn')?.addEventListener('click', (e) => {
      audio.enabled = !audio.enabled;
      savePrefs();
      e.currentTarget.classList.toggle('active', audio.enabled);
      e.currentTarget.setAttribute('aria-pressed', String(audio.enabled));
      e.currentTarget.innerHTML = audio.enabled ? UI_ICONS.soundOn : UI_ICONS.soundOff;
    });

    document.getElementById('chRulesBtn')?.addEventListener('click', openRulesModal);
    document.getElementById('chFocusBtn')?.addEventListener('click', () => setFocusMode(!state.focusMode));

    document.getElementById('chTipToggle')?.addEventListener('change', (e) => {
      state.learningTips = e.target.checked;
      savePrefs();
      updateTipBanner();
    });

    document.getElementById('chSelectMode')?.addEventListener('change', (e) => {
      state.mode = e.target.value;
      savePrefs();
      startNewGame(false);
    });

    document.getElementById('chSelectDiff')?.addEventListener('change', (e) => {
      state.difficulty = e.target.value;
      savePrefs();
      updateControls();
      updatePlayerBars();
    });

    document.getElementById('chSideW')?.addEventListener('click', () => {
      if (state.playerColor === 'w') return;
      state.playerColor = 'w';
      savePrefs();
      document.getElementById('chSideW')?.classList.add('active');
      document.getElementById('chSideB')?.classList.remove('active');
      startNewGame(false);
    });

    document.getElementById('chSideB')?.addEventListener('click', () => {
      if (state.playerColor === 'b') return;
      state.playerColor = 'b';
      savePrefs();
      document.getElementById('chSideB')?.classList.add('active');
      document.getElementById('chSideW')?.classList.remove('active');
      startNewGame(false);
    });

    document.getElementById('chNewBtn')?.addEventListener('click', () => startNewGame(true));

    document.getElementById('chUndoBtn')?.addEventListener('click', () => {
      if (state.aiThinking || engine.history.length === 0) return;
      state.hintMove = null;
      clearSelection();
      if (state.mode === 'ai') {
        engine.undoMove();
        if (engine.turn !== state.playerColor && engine.history.length > 0) engine.undoMove();
      } else {
        engine.undoMove();
      }
      saveGame();
      renderDynamic();
    });

    document.getElementById('chHintBtn')?.addEventListener('click', () => {
      if (state.aiThinking || !isHumanTurn() || engine.getGameStatus().over) return;
      const btn = document.getElementById('chHintBtn');
      if (btn) btn.disabled = true;
      setTimeout(() => {
        const best = ai.findBestMove(engine, 'medium');
        if (best) {
          state.hintMove = { from: best.from, to: best.to };
          setTip({ kind: 'hint', move: best, naamIdx: state.naamIdx });
          renderBoard();
        }
        updateControls();
      }, 30);
    });

    document.getElementById('chFlipBtn')?.addEventListener('click', () => {
      state.flipped = !state.flipped;
      renderBoard();
      updatePlayerBars();
    });

    panel.querySelectorAll('[data-board-th]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.boardTheme = btn.dataset.boardTh;
        savePrefs();
        if (root) root.dataset.boardTheme = state.boardTheme;
        panel.querySelectorAll('[data-board-th]').forEach((b) => b.classList.toggle('active', b.dataset.boardTh === state.boardTheme));
      });
    });

    document.getElementById('chAuraBtn')?.addEventListener('click', (e) => {
      state.naamAura = !state.naamAura;
      savePrefs();
      e.currentTarget.classList.toggle('active', state.naamAura);
      e.currentTarget.setAttribute('aria-pressed', String(state.naamAura));
      if (state.naamAura) spawnNaamBlossom(3, 4);
    });

    document.getElementById('chLotusBtn')?.addEventListener('click', (e) => {
      state.centerLotus = !state.centerLotus;
      savePrefs();
      e.currentTarget.classList.toggle('active', state.centerLotus);
      e.currentTarget.setAttribute('aria-pressed', String(state.centerLotus));
      document.getElementById('chLotusWatermark')?.classList.toggle('hidden', !state.centerLotus);
    });

    document.getElementById('chFinishBtn')?.addEventListener('click', (e) => {
      state.pieceFinish = state.pieceFinish === 'royal' ? 'classic' : 'royal';
      savePrefs();
      const isRoyal = state.pieceFinish === 'royal';
      e.currentTarget.classList.toggle('active', isRoyal);
      e.currentTarget.setAttribute('aria-pressed', String(isRoyal));
      renderBoard();
      updatePlayerBars();
    });

    document.getElementById('chCopyPgnBtn')?.addEventListener('click', async () => {
      const d = dict();
      if (engine.history.length === 0) {
        toast(d.pgnEmpty, 'warn');
        return;
      }
      const pgn = engine.exportPGN();
      try {
        await navigator.clipboard.writeText(pgn);
        toast(d.pgnCopied, 'success');
      } catch (_) {
        toast(pgn.slice(0, 60) + '…', 'info');
      }
    });

    document.getElementById('chSavePgnBtn')?.addEventListener('click', () => {
      const d = dict();
      if (engine.history.length === 0) {
        toast(d.pgnEmpty, 'warn');
        return;
      }
      const pgn = engine.exportPGN();
      if (global.ShriradhakrishnaApp && global.ShriradhakrishnaApp.downloadFile) {
        global.ShriradhakrishnaApp.downloadFile('shriradhakrishna-divya-chaturanga.pgn', pgn, 'application/x-chess-pgn');
      }
    });
  }

  function onLeave() {
    stopNaamCycle();
    if (state.aiTimer) {
      clearTimeout(state.aiTimer);
      state.aiTimer = null;
      state.aiThinking = false;
    }
    if (state.focusMode) setFocusMode(false);
    if (audio.naadOn) audio.setNaad(false);
  }

  const api = {
    render,
    onLeave,
    ChessEngine,
    ChessAI,
    NAAM_LIST,
    FLOAT_NAAMS,
    SHLOKAS,
    TEXT
  };

  global.ShriradhakrishnaChess = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
