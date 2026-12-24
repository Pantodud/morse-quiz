async function __qbjs_run() {
/* global constants: */ const CSV_FILE  =   "morse_dict.csv"; const STATS_FILE  =   "study_stats.csv"; const MAX_ENTRIES  =    50000; const MAX_SEARCH_RESULTS  =    200; const MAX_BTNS  =    95; const LIST_ROWS  =    2; 
/* shared variables: */ var dict = QB.initArray([0], {morse:'',english:'',weight:0,missed:0}); var dictCount = 0; var filteredIdx = QB.initArray([0], 0); var filteredCount = 0; var totalMatches = 0; var btns = QB.initArray([0], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}); var btnCount = 0; var appMode = 0; var searchQuery = ''; var scrollOffset = 0; var selectedEntry = 0; var statusMsg = ''; var statusIsError = 0; var soundMuted = 0; var quizDirection = 0; var missedOnlyMode = 0; var quizQuestionIdx = 0; var lastQuestionIdx = 0; var quizChoices = QB.initArray([0], 0); var quizCorrectSlot = 0; var quizPickedSlot = 0; var quizScore = 0; var quizTotal = 0; var spellInput = ''; var spellShiftOn = 0; var spellChecked = 0; var spellWasCorrect = 0; var spellHintsUsed = 0; var addMorse = ''; var addEnglish = ''; var addActiveField = 0; var gameActive = 0; var gameOver = 0; var gamePaused = 0; var gameScore = 0; var gameLives = 0; var gameWave = 0; var gameWordIdx = 0; var gameInput = ''; var planeX = 0; var planeDir = 0; var bombActive = 0; var bombX = 0; var bombY = 0; var bombDropX = 0; var bombSpeed = 0; var boomTimer = 0; var boomX = 0; var boomY = 0; var boomSuccess = 0; 
/* static method variables: */ 
async function main() {
QB.start(); QB.setTypeMap({ GXPOSITION:[{ name: 'x', type: 'LONG' }, { name: 'y', type: 'LONG' }], GXDEVICEINPUT:[{ name: 'deviceId', type: 'INTEGER' }, { name: 'deviceType', type: 'INTEGER' }, { name: 'inputType', type: 'INTEGER' }, { name: 'inputId', type: 'INTEGER' }, { name: 'inputValue', type: 'INTEGER' }], FETCHRESPONSE:[{ name: 'ok', type: 'INTEGER' }, { name: 'status', type: 'INTEGER' }, { name: 'statusText', type: 'STRING' }, { name: 'text', type: 'STRING' }], DICTENTRY:[{ name: 'morse', type: 'STRING' }, { name: 'english', type: 'STRING' }, { name: 'weight', type: 'INTEGER' }, { name: 'missed', type: 'INTEGER' }], UIBTN:[{ name: 'x', type: 'INTEGER' }, { name: 'y', type: 'INTEGER' }, { name: 'w', type: 'INTEGER' }, { name: 'h', type: 'INTEGER' }, { name: 'label', type: 'STRING' }, { name: 'action', type: 'STRING' }, { name: 'param', type: 'STRING' }]});
    await GX.registerGameEvents(function(e){});
    QB.sub_Screen(0);

QB.setData(["... --- ..." , "SOS",".... . .-.. .-.. ---" , "hello",".-- --- .-. .-.. -.." , "world","-- --- .-. ... ." , "morse","END_DATA" , "END_DATA"]);
QB.setDataLabel('STARTERDICTDATA',  0);
/* implicit variables: */ 
   // Declare Function ToCp437$ (s As String)
   // Declare Function Cp437ToUtf8$ (s As String)
   QB.resizeArray(dict, [{l: 1,u: MAX_ENTRIES}], {morse:'',english:'',weight:0,missed:0}, false);  /* DICTENTRY */ 
   dictCount = 0;  /* LONG */ 
   QB.resizeArray(filteredIdx, [{l: 1,u: MAX_SEARCH_RESULTS}], 0, false);  /* LONG */ 
   filteredCount = 0;  /* INTEGER */ 
   totalMatches = 0;  /* LONG */ 
   QB.resizeArray(btns, [{l: 1,u: MAX_BTNS}], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}, false);  /* UIBTN */ 
   btnCount = 0;  /* INTEGER */ 
   appMode = 0;  /* INTEGER */ 
   searchQuery = '';  /* STRING */ 
   scrollOffset = 0;  /* INTEGER */ 
   selectedEntry = 0;  /* LONG */ 
   statusMsg = '';  /* STRING */ 
   statusIsError = 0;  /* INTEGER */ 
   soundMuted = 0;  /* INTEGER */ 
   quizDirection = 0;  /* INTEGER */ 
   missedOnlyMode = 0;  /* INTEGER */ 
   quizQuestionIdx = 0;  /* LONG */ 
   lastQuestionIdx = 0;  /* LONG */ 
   QB.resizeArray(quizChoices, [{l: 1,u: 4}], 0, false);  /* LONG */ 
   quizCorrectSlot = 0;  /* INTEGER */ 
   quizPickedSlot = 0;  /* INTEGER */ 
   quizScore = 0;  /* LONG */ 
   quizTotal = 0;  /* LONG */ 
   spellInput = '';  /* STRING */ 
   spellShiftOn = 0;  /* INTEGER */ 
   spellChecked = 0;  /* INTEGER */ 
   spellWasCorrect = 0;  /* INTEGER */ 
   spellHintsUsed = 0;  /* INTEGER */ 
   addMorse = '';  /* STRING */ 
   addEnglish = '';  /* STRING */ 
   addActiveField = 0;  /* INTEGER */ 
   gameActive = 0;  /* INTEGER */ 
   gameOver = 0;  /* INTEGER */ 
   gamePaused = 0;  /* INTEGER */ 
   gameScore = 0;  /* LONG */ 
   gameLives = 0;  /* INTEGER */ 
   gameWave = 0;  /* INTEGER */ 
   gameWordIdx = 0;  /* LONG */ 
   gameInput = '';  /* STRING */ 
   planeX = 0;  /* SINGLE */ 
   planeDir = 0;  /* INTEGER */ 
   bombActive = 0;  /* INTEGER */ 
   bombX = 0;  /* SINGLE */ 
   bombY = 0;  /* SINGLE */ 
   bombDropX = 0;  /* SINGLE */ 
   bombSpeed = 0;  /* SINGLE */ 
   boomTimer = 0;  /* INTEGER */ 
   boomX = 0;  /* SINGLE */ 
   boomY = 0;  /* SINGLE */ 
   boomSuccess = 0;  /* INTEGER */ 
   QB.sub_Randomize(false, QB.func_Timer())
   QB.sub_Screen( (QB.func__NewImage(  960,    740,    32)));
   QB.sub__Title( "Morse Quiz");
   appMode = Math.round(  1 );
   searchQuery = "";
   scrollOffset = Math.round(  0 );
   selectedEntry = Math.round(  0 );
   quizDirection = Math.round(  1 );
   missedOnlyMode = Math.round(  0 );
   quizQuestionIdx = Math.round(  0 );
   lastQuestionIdx = Math.round(  0 );
   quizScore = Math.round(  0 );
   quizTotal = Math.round(  0 );
   spellInput = "";
   spellShiftOn = Math.round(  0 );
   spellChecked = Math.round(  0 );
   spellWasCorrect = Math.round(  0 );
   spellHintsUsed = Math.round(  0 );
   addMorse = "";
   addEnglish = "";
   addActiveField = Math.round(  1 );
   //-------- BEGIN JS native code block --------
    if (window.GitHubSync) { await window.GitHubSync.SyncOnStartup(); }
//-------- END JS native code block --------
   await sub_InitOrLoadDictionary();
   await sub_LoadStudyStats(  STATS_FILE);
   await sub_ApplySearchFilter();
   if ( dictCount >=  4) {
      await sub_SetupNewQuizQuestion();
   }
   await sub_MainLoop();
   QB.halt(); return;
/* implicit variables: */ 
QB.end();
} await main();

async function sub_MainLoop() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mx = 0;  /* INTEGER */ var my = 0;  /* INTEGER */ var mb = 0;  /* INTEGER */ 
   var prevMb = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ 
   var ___v7641413 = 0; ___l0: do { if (QB.halted()) { return; }___v7641413++;   if (___v7641413 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub__Limit(  60);
      var ___v1068624 = 0; ___l3576428: while (QB.func__MouseInput()) { if (QB.halted()) { return; }___v1068624++;   if (___v1068624 % 100 == 0) { await QB.autoLimit(); }
         mx = Math.round( QB.func__MouseX() );
         my = Math.round( QB.func__MouseY() );
         mb = Math.round( (QB.func__MouseButton(  1)) );
         if ( mb ==   - 1 &  prevMb ==   0) {
            if ( appMode ==   1 &  mx >=  20 &  mx <=  725 &  my >=  65 &  my <=  135) {
               var clickedRow = 0;  /* INTEGER */ 
               clickedRow = Math.round(  QB.func_Fix(QB.func_Cint(( my -  65)  ) / QB.func_Cint(   35)) +  1 +  scrollOffset );
               if ( clickedRow >=  1 &  clickedRow <=  filteredCount) {
                  selectedEntry = Math.round( QB.arrayValue(filteredIdx, [ clickedRow]).value );
               }
            } else if ( appMode ==   4) {
               if ( mx >=  20 &  mx <=  920 &  my >=  40 &  my <=  65) {
                  addActiveField = Math.round(  1 );
               } else if ( mx >=  20 &  mx <=  920 &  my >=  70 &  my <=  95) {
                  addActiveField = Math.round(  2 );
               }
            }
            var ___v480418 = 0; ___l7075312: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v480418++;   if (___v480418 % 100 == 0) { await QB.autoLimit(); }
               if ( mx >= QB.arrayValue(btns, [ i]).value .x &  mx <= QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w) {
                  if ( my >= QB.arrayValue(btns, [ i]).value .y &  my <= QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h) {
                     await sub_HandleButtonClick( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param);
                     break ___l7075312;
                  }
               }
            } 
         }
         prevMb = Math.round(  mb );
      }
      if ( appMode ==   5) {
         await sub_UpdateGameMode();
      }
      await sub_DrawScreen();
      QB.sub__Display();
   } while ((1));
}
async function sub_HandleButtonClick(act/*STRING*/,param/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var slot = 0;  /* INTEGER */ var mCount = 0;  /* LONG */ var ch = '';  /* STRING */ 
   var i = 0;  /* LONG */ 
   ___v7288614: { var ___v5364588 =  act; 
      if (___v5364588 == "MODE_DICT") {___v6161923: { 
      if ( appMode ==   5 &  gameOver ==   0) {
         gamePaused = Math.round(  1 );
      }
      appMode = Math.round(  1 );
      statusIsError = Math.round(  0 );
      statusMsg = "Type to filter entries.";
      } } else if (___v5364588 == "MODE_QUIZ") {___v2480838: { 
      if ( dictCount < 4) {
         statusIsError = Math.round(  1 );
         statusMsg = "Need 4+ entries for Multiple-Choice Quiz.";
      } else {
         if ( appMode ==   5 &  gameOver ==   0) {
            gamePaused = Math.round(  1 );
         }
         appMode = Math.round(  2 );
         statusIsError = Math.round(  0 );
         if ( quizQuestionIdx ==   0) {
            await sub_SetupNewQuizQuestion();
         }
         statusMsg = "Tap translation.";
      }
      } } else if (___v5364588 == "MODE_SPELL") {___v4082566: { 
      if ( appMode ==   5 &  gameOver ==   0) {
         gamePaused = Math.round(  1 );
      }
      appMode = Math.round(  3 );
      statusIsError = Math.round(  0 );
      if ( quizQuestionIdx ==   0) {
         await sub_SetupNewQuizQuestion();
      }
      statusMsg = "Type translation or tap HINT.";
      } } else if (___v5364588 == "MODE_ADD") {___v9476965: { 
      if ( appMode ==   5 &  gameOver ==   0) {
         gamePaused = Math.round(  1 );
      }
      appMode = Math.round(  4 );
      statusIsError = Math.round(  0 );
      statusMsg = "Add MORSE top, ENG term below. SYNC entry.";
      } } else if (___v5364588 == "GH_CONFIG") {___v7070014: { 
      //-------- BEGIN JS native code block --------
                if (window.GitHubSync) { window.GitHubSync.Configure(); }
                else { alert("github_sync.js is not loaded!"); }
//-------- END JS native code block --------
      } } else if (___v5364588 == "ADD_CHAR") {___v9837131: { 
      searchQuery =  searchQuery +  param;
      await sub_ApplySearchFilter();
      } } else if (___v5364588 == "TOGGLE_GAME") {___v4271988: { 
      if ( dictCount < 1) {
         statusIsError = Math.round(  1 );
         statusMsg = "Need > 0 entries for Game.";
      } else {
         appMode = Math.round(  5 );
         if ( gameActive ==   1 &  gameOver ==   0) {
            gamePaused = Math.round(  1 );
            statusIsError = Math.round(  0 );
            statusMsg = "PAUSED. Tap PAUSE to resume.";
         } else {
            await sub_StartNewGame();
         }
      }
      } } else if (___v5364588 == "GAME_PAUSE") {___v4633799: { 
      if ( appMode ==   5 &  gameOver ==   0) {
         gamePaused = Math.round(  1 -  gamePaused );
         statusIsError = Math.round(  0 );
         if ( gamePaused ==   1) {
            statusMsg = "GAME PAUSED. Tap PAUSE to resume.";
         } else {
            statusMsg = "Game resumed!";
         }
      }
      } } else if (___v5364588 == "GAME_KEY") {___v6924219: { 
      if ( appMode ==   5 &  gameOver ==   0 &  gamePaused ==   0) {
         if ( param ==  "BKSP" ) {
            if ((QB.func_Len(  gameInput))  > 0) {
               gameInput = (QB.func_Left(  gameInput,   (QB.func_Len(  gameInput))  -  1));
            }
         } else if ( param ==  "CLEAR" ) {
            gameInput = "";
         } else {
            await sub_PlayMorseTone(  param);
            gameInput =  gameInput +  param;
         }
         await sub_CheckGameDetonation();
      }
      } } else if (___v5364588 == "GAME_COMMIT") {___v6800396: { 
      if ( appMode ==   5 &  gameOver ==   0 &  gamePaused ==   0) {
         await sub_CommitGameInput();
      }
      } } else if (___v5364588 == "GAME_RESTART") {___v6304556: { 
      if ( appMode ==   5) {
         await sub_StartNewGame();
      }
      } } else if (___v5364588 == "SCROLL_UP") {___v2269004: { 
      if ( scrollOffset > 0) {
         scrollOffset = Math.round(  scrollOffset -  1 );
      }
      } } else if (___v5364588 == "SCROLL_DOWN") {___v5319874: { 
      if ( scrollOffset +  LIST_ROWS < filteredCount) {
         scrollOffset = Math.round(  scrollOffset +  1 );
      }
      } } else if (___v5364588 == "TOGGLE_DIR") {___v209622: { 
      quizDirection = Math.round(  3 -  quizDirection );
      quizScore = Math.round(  0 );
      quizTotal = Math.round(  0 );
      await sub_SetupNewQuizQuestion();
      } } else if (___v5364588 == "TOGGLE_POOL") {___v2788304: { 
      if ( missedOnlyMode ==   0) {
         mCount = Math.round( await func_CountMissedWords() );
         if ( mCount ==   0) {
            statusIsError = Math.round(  1 );
            statusMsg = "No missed words right now!";
         } else {
            missedOnlyMode = Math.round(  1 );
            lastQuestionIdx = Math.round(  0 );
            if ( appMode ==   5) {
               await sub_SpawnNextGameBomb();
            } else {
               await sub_SetupNewQuizQuestion();
            }
         }
      } else {
         missedOnlyMode = Math.round(  0 );
         if ( appMode ==   5) {
            await sub_SpawnNextGameBomb();
         } else {
            await sub_SetupNewQuizQuestion();
         }
      }
      } } else if (___v5364588 == "RESET_STATS") {___v5183483: { 
      var ___v6522939 = 0; ___l1979270: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v6522939++;   if (___v6522939 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(dict, [ i]).value .weight = Math.round(  3 );
         QB.arrayValue(dict, [ i]).value .missed = Math.round(  0 );
      } 
      missedOnlyMode = Math.round(  0 );
      quizScore = Math.round(  0 );
      quizTotal = Math.round(  0 );
      await sub_SaveStudyStats(  STATS_FILE);
      await sub_SetupNewQuizQuestion();
      statusIsError = Math.round(  0 );
      statusMsg = "Spaced-repetition stats reset.";
      } } else if (___v5364588 == "QUIZ_CHOICE") {___v7473842: { 
      if ( quizPickedSlot ==   0) {
         slot = Math.round( (QB.func_Val(  param)) );
         quizPickedSlot = Math.round(  slot );
         quizTotal = Math.round(  quizTotal +  1 );
         if ( slot ==   quizCorrectSlot) {
            quizScore = Math.round(  quizScore +  1 );
            await sub_RecordMasteryResult(  quizQuestionIdx,    1);
            statusIsError = Math.round(  0 );
            statusMsg = "CORRECT! Tap NEXT.";
         } else {
            await sub_RecordMasteryResult(  quizQuestionIdx,    0);
            statusIsError = Math.round(  1 );
            statusMsg = "INCORRECT. See Missed Queue.";
         }
      }
      } } else if (___v5364588 == "NEXT_Q") {___v2750404: { 
      await sub_AdvanceAfterQuestion();
      } } else if (___v5364588 == "VK_CHAR") {___v6907899: { 
      ch =  param;
      await sub_PlayMorseTone(  ch);
      if ( spellShiftOn ==   1) {
         ch = (await func_ToMorseUpper(  ch));
      }
      if ( appMode ==   1) {
         searchQuery =  searchQuery +  ch;
         await sub_ApplySearchFilter();
      } else if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput =  spellInput +  ch;
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1) {
            addMorse =  addMorse +  ch;
         } else {
            addEnglish =  addEnglish +  ch;
         }
      }
      if ( spellShiftOn ==   1) {
         spellShiftOn = Math.round(  0 );
      }
      } } else if (___v5364588 == "VK_BKSP") {___v1348867: { 
      if ( appMode ==   1 & (QB.func_Len(  searchQuery))  > 0) {
         searchQuery = (QB.func_Left(  searchQuery,   (QB.func_Len(  searchQuery))  -  1));
         await sub_ApplySearchFilter();
      } else if ( appMode ==   3 &  spellChecked ==   0 & (QB.func_Len(  spellInput))  > 0) {
         spellInput = (QB.func_Left(  spellInput,   (QB.func_Len(  spellInput))  -  1));
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1 & (QB.func_Len(  addMorse))  > 0) {
            addMorse = (QB.func_Left(  addMorse,   (QB.func_Len(  addMorse))  -  1));
         } else if ( addActiveField ==   2 & (QB.func_Len(  addEnglish))  > 0) {
            addEnglish = (QB.func_Left(  addEnglish,   (QB.func_Len(  addEnglish))  -  1));
         }
      }
      } } else if (___v5364588 == "VK_CLEAR") {___v6660608: { 
      if ( appMode ==   1) {
         searchQuery = "";
         await sub_ApplySearchFilter();
      } else if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput = "";
      } else if ( appMode ==   4) {
         addMorse = "";
         addEnglish = "";
         addActiveField = Math.round(  1 );
      }
      } } else if (___v5364588 == "VK_SHIFT") {___v6696454: { 
      spellShiftOn = Math.round(  1 -  spellShiftOn );
      } } else if (___v5364588 == "VK_SPACE") {___v3050709: { 
      await sub_PlayMorseTone( " ");
      if ( appMode ==   1) {
         searchQuery =  searchQuery + " ";
         await sub_ApplySearchFilter();
      } else if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput =  spellInput + " ";
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1) {
            addMorse =  addMorse + " ";
         } else {
            addEnglish =  addEnglish + " ";
         }
      }
      } } else if (___v5364588 == "VK_SWITCH") {___v1477568: { 
      addActiveField = Math.round(  3 -  addActiveField );
      } } else if (___v5364588 == "VK_HINT") {___v3103119: { 
      if ( appMode ==   5) {
         if ( gameOver ==   0) {
            await sub_ShowGameHint();
         }
      } else if ( spellChecked ==   0) {
         await sub_ShowSpellingHint();
      }
      } } else if (___v5364588 == "VK_SUBMIT") {___v9383081: { 
      if ( spellChecked ==   0) {
         await sub_GradeSpellingAnswer();
      } else {
         await sub_AdvanceAfterQuestion();
      }
      } } else if (___v5364588 == "SAVE_NEW_WORD") {___v1448348: { 
      await sub_SaveNewDictionaryEntry();
      } } else if (___v5364588 == "TOGGLE_SOUND") {___v9412093: { 
      soundMuted = Math.round(  1 -  soundMuted );
      if ( soundMuted ==   1) {
         await sub_StopMorseAudio();
      }
      } } else if (___v5364588 == "PLAY_MORSE") {___v2417220: { 
      if ( appMode ==   1) {
         if ( selectedEntry > 0) {
            await sub_PlayMorseSequence( QB.arrayValue(dict, [ selectedEntry]).value .morse);
         }
      } else if ( appMode ==   2 |  appMode ==   3) {
         if ( quizQuestionIdx > 0) {
            await sub_PlayMorseSequence( QB.arrayValue(dict, [ quizQuestionIdx]).value .morse);
         }
      }
    }  } } 
}
async function sub_SaveNewDictionaryEntry() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var sClean = '';  /* STRING */ var eClean = '';  /* STRING */ 
   var sUtf8 = '';  /* STRING */ var eUtf8 = '';  /* STRING */ 
   sClean = (await func_ToCp437( (QB.func__Trim(  addMorse))));
   eClean = (await func_ToCp437( (QB.func__Trim(  addEnglish))));
   if ((QB.func_Len(  sClean))  ==   0 | (QB.func_Len(  eClean))  ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Enter Morse and English terms.";
      return;
   }
   if ( dictCount >=  MAX_ENTRIES) {
      statusIsError = Math.round(  1 );
      statusMsg = "Dictionary limit ("  + (QB.func__Trim( (QB.func_Str(  MAX_ENTRIES))))  + ") reached.";
      return;
   }
   dictCount = Math.round(  dictCount +  1 );
   QB.arrayValue(dict, [ dictCount]).value .morse =  sClean;
   QB.arrayValue(dict, [ dictCount]).value .english =  eClean;
   QB.arrayValue(dict, [ dictCount]).value .weight = Math.round(  3 );
   QB.arrayValue(dict, [ dictCount]).value .missed = Math.round(  0 );
   await sub_SaveFullDictionaryCSV();
   sUtf8 = (await func_Cp437ToUtf8(  sClean));
   eUtf8 = (await func_Cp437ToUtf8(  eClean));
   //-------- BEGIN JS native code block --------
        if (window.GitHubSync) { await window.GitHubSync.PushCSV(sUtf8, eUtf8); }
        else { alert("github_sync.js is not loaded!"); }
//-------- END JS native code block --------
   await sub_ApplySearchFilter();
   addMorse = "";
   addEnglish = "";
   addActiveField = Math.round(  1 );
   statusIsError = Math.round(  0 );
   statusMsg = "SAVED & SYNCING (#"  + (QB.func__Trim( (QB.func_Str(  dictCount))))  + "): "  +  sClean + " -> "  +  eClean;
}
async function sub_ShowSpellingHint() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var targetAns = '';  /* STRING */ var masked = '';  /* STRING */ var c = '';  /* STRING */ 
   var i = 0;  /* INTEGER */ var targetLen = 0;  /* INTEGER */ 
   if ( quizDirection ==   1) {
      targetAns = (QB.func__Trim( QB.arrayValue(dict, [ quizQuestionIdx]).value .english));
   } else {
      targetAns = (QB.func__Trim( QB.arrayValue(dict, [ quizQuestionIdx]).value .morse));
   }
   targetLen = Math.round( (QB.func_Len(  targetAns)) );
   if ( targetLen ==   0) {
      return;
   }
   if ( spellHintsUsed < targetLen) {
      spellHintsUsed = Math.round(  spellHintsUsed +  1 );
      var ___v8893418 = 0; ___l4587751: while ( spellHintsUsed < targetLen & (QB.func_Mid(  targetAns,    spellHintsUsed,    1))  ==  " ") { if (QB.halted()) { return; }___v8893418++;   if (___v8893418 % 100 == 0) { await QB.autoLimit(); }
         spellHintsUsed = Math.round(  spellHintsUsed +  1 );
      }
   }
   if ((QB.func_Len(  spellInput))  ==   0 &  spellHintsUsed >=  1) {
      spellInput = (QB.func_Left(  targetAns,    1));
   }
   masked = "";
   var ___v1986333 = 0; ___l399634: for ( i=  1; (1 > 0) ? ( i <=  targetLen) : ( i >=  targetLen);  i+=1) { if (QB.halted()) { return; } ___v1986333++;   if (___v1986333 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  targetAns,    i,    1));
      if ( i <=  spellHintsUsed |  c ==  " " ) {
         masked =  masked +  c;
      } else {
         masked =  masked + "_";
      }
   } 
   statusIsError = Math.round(  0 );
   statusMsg = "HINT ("  + (QB.func__Trim( (QB.func_Str(  spellHintsUsed))))  + "/"  + (QB.func__Trim( (QB.func_Str(  targetLen))))  + "): "  +  masked;
}
async function sub_ShowGameHint() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var targetAns = '';  /* STRING */ var masked = '';  /* STRING */ var c = '';  /* STRING */ 
   var i = 0;  /* INTEGER */ var targetLen = 0;  /* INTEGER */ 
   targetAns = (QB.func__Trim( QB.arrayValue(dict, [ gameWordIdx]).value .morse));
   targetLen = Math.round( (QB.func_Len(  targetAns)) );
   if ( targetLen ==   0) {
      return;
   }
   if ( spellHintsUsed < targetLen) {
      spellHintsUsed = Math.round(  spellHintsUsed +  1 );
      var ___v8086727 = 0; ___l785196: while ( spellHintsUsed < targetLen & (QB.func_Mid(  targetAns,    spellHintsUsed,    1))  ==  " ") { if (QB.halted()) { return; }___v8086727++;   if (___v8086727 % 100 == 0) { await QB.autoLimit(); }
         spellHintsUsed = Math.round(  spellHintsUsed +  1 );
      }
   }
   if ((QB.func_Len(  gameInput))  ==   0 &  spellHintsUsed >=  1) {
      gameInput = (QB.func_Left(  targetAns,    1));
   }
   masked = "";
   var ___v2367710 = 0; ___l1962776: for ( i=  1; (1 > 0) ? ( i <=  targetLen) : ( i >=  targetLen);  i+=1) { if (QB.halted()) { return; } ___v2367710++;   if (___v2367710 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  targetAns,    i,    1));
      if ( i <=  spellHintsUsed |  c ==  " " ) {
         masked =  masked +  c;
      } else {
         masked =  masked + "_";
      }
   } 
   statusIsError = Math.round(  0 );
   statusMsg = "HINT ("  + (QB.func__Trim( (QB.func_Str(  spellHintsUsed))))  + "/"  + (QB.func__Trim( (QB.func_Str(  targetLen))))  + "): "  +  masked;
}
async function sub_AdvanceAfterQuestion() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( missedOnlyMode ==   1 & await func_CountMissedWords() ==   0) {
      missedOnlyMode = Math.round(  0 );
      await sub_SetupNewQuizQuestion();
      statusIsError = Math.round(  0 );
      statusMsg = "Missed words reset! Now All-Words mode.";
   } else {
      await sub_SetupNewQuizQuestion();
   }
}
async function sub_RecordMasteryResult(idx/*LONG*/,isCorrect/*INTEGER*/) {
if (QB.halted()) { return; }; idx = Math.round(idx); isCorrect = Math.round(isCorrect); 
/* implicit variables: */ 
   if ( isCorrect ==   1) {
      if (QB.arrayValue(dict, [ idx]).value .weight > 1) {
         QB.arrayValue(dict, [ idx]).value .weight = Math.round( QB.arrayValue(dict, [ idx]).value .weight -  1 );
      }
      QB.arrayValue(dict, [ idx]).value .missed = Math.round(  0 );
   } else {
      QB.arrayValue(dict, [ idx]).value .weight = Math.round( QB.arrayValue(dict, [ idx]).value .weight +  4 );
      if (QB.arrayValue(dict, [ idx]).value .weight > 20) {
         QB.arrayValue(dict, [ idx]).value .weight = Math.round(  20 );
      }
      QB.arrayValue(dict, [ idx]).value .missed = Math.round(  1 );
   }
   await sub_SaveStudyStats(  STATS_FILE);
}
async function sub_GradeSpellingAnswer() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var userAns = '';  /* STRING */ var targetAns = '';  /* STRING */ 
   var userLower = '';  /* STRING */ var targetLower = '';  /* STRING */ 
   userAns = (QB.func__Trim(  spellInput));
   if ( quizDirection ==   1) {
      targetAns = (QB.func__Trim( QB.arrayValue(dict, [ quizQuestionIdx]).value .english));
   } else {
      targetAns = (QB.func__Trim( QB.arrayValue(dict, [ quizQuestionIdx]).value .morse));
   }
   if ((QB.func_Len(  userAns))  ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Type (or tap HINT) first.";
      return;
   }
   spellChecked = Math.round(  1 );
   quizTotal = Math.round(  quizTotal +  1 );
   userLower = (await func_ToMorseLower(  userAns));
   targetLower = (await func_ToMorseLower(  targetAns));
   if ( userLower ==   targetLower) {
      spellWasCorrect = Math.round(  1 );
      quizScore = Math.round(  quizScore +  1 );
      await sub_RecordMasteryResult(  quizQuestionIdx,    1);
      statusIsError = Math.round(  0 );
      statusMsg = "EXACT MATCH! Tap NEXT.";
   } else {
      spellWasCorrect = Math.round(  0 );
      await sub_RecordMasteryResult(  quizQuestionIdx,    0);
      statusIsError = Math.round(  1 );
      if ((await func_StripAccentsLower(  userLower))  ==  (await func_StripAccentsLower(  targetLower)) ) {
         statusMsg = "ALMOST. Accents!: "  +  targetAns;
      } else {
         statusMsg = "Wrong. It is: "  +  targetAns;
      }
   }
}
async function sub_InitOrLoadDictionary() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var lineNum = 0;  /* LONG */ 
   var sVal = '';  /* STRING */ var eVal = '';  /* STRING */ 
   dictCount = Math.round(  0 );
   if (~(await QB.func__FileExists(  CSV_FILE)) ) {
      QB.sub_Restore('STARTERDICTDATA');
      var ___v293531 = 0; ___l6928664: do { if (QB.halted()) { return; }___v293531++;   if (___v293531 % 100 == 0) { await QB.autoLimit(); }
         var ___v5930740 = new Array( 2); QB.sub_Read(___v5930740);  sVal = ___v5930740[ 0];  eVal = ___v5930740[ 1]; 
         if ( sVal ==  "END_DATA" ) {
            break ___l6928664;
         }
         if ( dictCount < MAX_ENTRIES) {
            dictCount = Math.round(  dictCount +  1 );
            QB.arrayValue(dict, [ dictCount]).value .morse = (await func_ToCp437(  sVal));
            QB.arrayValue(dict, [ dictCount]).value .english = (await func_ToCp437(  eVal));
            QB.arrayValue(dict, [ dictCount]).value .weight = Math.round(  3 );
            QB.arrayValue(dict, [ dictCount]).value .missed = Math.round(  0 );
         }
      } while ((1));
      await sub_SaveFullDictionaryCSV();
      statusMsg = "Loaded"  + (QB.func_Str(  dictCount))  + " starter entries into offline storage.";
      return;
   }
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(CSV_FILE, QB.INPUT, ff);
   lineNum = Math.round(  0 );
   var ___v731166 = 0; ___l1198679: while ((~(QB.func_EOF(  ff)))  & ( dictCount < MAX_ENTRIES)) { if (QB.halted()) { return; }___v731166++;   if (___v731166 % 100 == 0) { await QB.autoLimit(); }
      var ___v499794 = new Array( 2); await QB.sub_InputFromFile(ff, ___v499794);    sVal = ___v499794[ 0];    eVal = ___v499794[ 1]; 
      lineNum = Math.round(  lineNum +  1 );
      if ( lineNum ==   1 & (QB.func_UCase( (QB.func__Trim(  sVal))))  ==  "MORSE"  & (QB.func_UCase( (QB.func__Trim(  eVal))))  ==  "ENGLISH" ) {
      } else if ((QB.func_Len( (QB.func__Trim(  sVal))))  > 0 & (QB.func_Len( (QB.func__Trim(  eVal))))  > 0) {
         dictCount = Math.round(  dictCount +  1 );
         QB.arrayValue(dict, [ dictCount]).value .morse = (await func_ToCp437( (QB.func__Trim(  sVal))));
         QB.arrayValue(dict, [ dictCount]).value .english = (await func_ToCp437( (QB.func__Trim(  eVal))));
         QB.arrayValue(dict, [ dictCount]).value .weight = Math.round(  3 );
         QB.arrayValue(dict, [ dictCount]).value .missed = Math.round(  0 );
      }
   }
   QB.sub_Close(ff);
   statusMsg = "Loaded"  + (QB.func_Str(  dictCount))  + " entries from offline/synced storage.";
}
async function sub_SaveFullDictionaryCSV() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(CSV_FILE, QB.OUTPUT, ff);
   await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + "Morse"  + (QB.func_Chr(  34))  + ","  + (QB.func_Chr(  34))  + "English"  + (QB.func_Chr(  34))]);
   var ___v9602898 = 0; ___l2970642: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v9602898++;   if (___v9602898 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .morse + (QB.func_Chr(  34))  + ","  + (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .english + (QB.func_Chr(  34))]);
   } 
   QB.sub_Close(ff);
}
async function sub_LoadStudyStats(filename/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   var sVal = '';  /* STRING */ var wVal = 0;  /* INTEGER */ var mVal = 0;  /* INTEGER */ 
   if (~(await QB.func__FileExists(  filename))  |  dictCount ==   0) {
      return;
   }
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(filename, QB.INPUT, ff);
   var ___v5068431 = 0; ___l9446731: while (~(QB.func_EOF(  ff))) { if (QB.halted()) { return; }___v5068431++;   if (___v5068431 % 100 == 0) { await QB.autoLimit(); }
      var ___v9618737 = new Array( 3); await QB.sub_InputFromFile(ff, ___v9618737);    sVal = ___v9618737[ 0];    wVal = QB.toInteger(___v9618737[ 1]);    mVal = QB.toInteger(___v9618737[ 2]); 
      var ___v3151653 = 0; ___l1096603: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v3151653++;   if (___v3151653 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(dict, [ i]).value .morse ==   sVal) {
            if ( wVal >=  1 &  wVal <=  20) {
               QB.arrayValue(dict, [ i]).value .weight = Math.round(  wVal );
            }
            if ( mVal ==   0 |  mVal ==   1) {
               QB.arrayValue(dict, [ i]).value .missed = Math.round(  mVal );
            }
            break ___l1096603;
         }
      } 
   }
   QB.sub_Close(ff);
}
async function sub_SaveStudyStats(filename/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(filename, QB.OUTPUT, ff);
   var ___v7811670 = 0; ___l1895559: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v7811670++;   if (___v7811670 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(dict, [ i]).value .weight !=   3 | QB.arrayValue(dict, [ i]).value .missed !=   0) {
         await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .morse + (QB.func_Chr(  34))  + ","  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(dict, [ i]).value .weight))))  + ","  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(dict, [ i]).value .missed))))]);
      }
   } 
   QB.sub_Close(ff);
}
async function func_CountMissedWords() {
if (QB.halted()) { return; }; 
var CountMissedWords = null;
/* implicit variables: */ 
   var i = 0;  /* LONG */ var c = 0;  /* LONG */ 
   c = Math.round(  0 );
   var ___v525742 = 0; ___l2994856: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v525742++;   if (___v525742 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(dict, [ i]).value .missed ==   1) {
         c = Math.round(  c +  1 );
      }
   } 
   CountMissedWords = Math.round(  c );
return CountMissedWords;
}
async function sub_ApplySearchFilter() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* LONG */ 
   var qLower = '';  /* STRING */ var sLower = '';  /* STRING */ var eLower = '';  /* STRING */ 
   filteredCount = Math.round(  0 );
   totalMatches = Math.round(  0 );
   scrollOffset = Math.round(  0 );
   qLower = (await func_ToMorseLower( (QB.func__Trim(  searchQuery))));
   var ___v6917726 = 0; ___l3066750: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v6917726++;   if (___v6917726 % 100 == 0) { await QB.autoLimit(); }
      if ((QB.func_Len(  qLower))  ==   0) {
         totalMatches = Math.round(  totalMatches +  1 );
         if ( filteredCount < MAX_SEARCH_RESULTS) {
            filteredCount = Math.round(  filteredCount +  1 );
            QB.arrayValue(filteredIdx, [ filteredCount]).value = Math.round(  i );
         }
      } else {
         sLower = (await func_ToMorseLower( QB.arrayValue(dict, [ i]).value .morse));
         eLower = (await func_ToMorseLower( QB.arrayValue(dict, [ i]).value .english));
         if ((QB.func_InStr(  sLower,    qLower))  > 0 | (QB.func_InStr(  eLower,    qLower))  > 0) {
            totalMatches = Math.round(  totalMatches +  1 );
            if ( filteredCount < MAX_SEARCH_RESULTS) {
               filteredCount = Math.round(  filteredCount +  1 );
               QB.arrayValue(filteredIdx, [ filteredCount]).value = Math.round(  i );
            }
         }
      }
   } 
   if ( filteredCount > 0) {
      selectedEntry = Math.round( QB.arrayValue(filteredIdx, [ 1]).value );
   } else {
      selectedEntry = Math.round(  0 );
   }
}
async function sub_SetupNewQuizQuestion() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* LONG */ var j = 0;  /* INTEGER */ var candidate = 0;  /* LONG */ var duplicate = 0;  /* INTEGER */ 
   var totalWeight = 0;  /* LONG */ var roll = 0;  /* LONG */ var running = 0;  /* LONG */ var mCount = 0;  /* LONG */ 
   if ( dictCount < 1) {
      return;
   }
   quizPickedSlot = Math.round(  0 );
   spellInput = "";
   spellShiftOn = Math.round(  0 );
   spellChecked = Math.round(  0 );
   spellWasCorrect = Math.round(  0 );
   spellHintsUsed = Math.round(  0 );
   statusIsError = Math.round(  0 );
   mCount = Math.round( await func_CountMissedWords() );
   if ( missedOnlyMode ==   1 &  mCount ==   0) {
      missedOnlyMode = Math.round(  0 );
   }
   totalWeight = Math.round(  0 );
   var ___v7133573 = 0; ___l317799: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v7133573++;   if (___v7133573 % 100 == 0) { await QB.autoLimit(); }
      if ( missedOnlyMode ==   0 | QB.arrayValue(dict, [ i]).value .missed ==   1) {
         if ( i !=   lastQuestionIdx |  dictCount ==   1 | ( missedOnlyMode ==   1 &  mCount ==   1) ) {
            totalWeight = Math.round(  totalWeight + QB.arrayValue(dict, [ i]).value .weight );
         }
      }
   } 
   roll = Math.round( (QB.func_Int( QB.func_Rnd() *  totalWeight))  +  1 );
   running = Math.round(  0 );
   quizQuestionIdx = Math.round(  1 );
   var ___v8268084 = 0; ___l13278: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v8268084++;   if (___v8268084 % 100 == 0) { await QB.autoLimit(); }
      if ( missedOnlyMode ==   0 | QB.arrayValue(dict, [ i]).value .missed ==   1) {
         if ( i !=   lastQuestionIdx |  dictCount ==   1 | ( missedOnlyMode ==   1 &  mCount ==   1) ) {
            running = Math.round(  running + QB.arrayValue(dict, [ i]).value .weight );
            if ( roll <=  running) {
               quizQuestionIdx = Math.round(  i );
               break ___l13278;
            }
         }
      }
   } 
   lastQuestionIdx = Math.round(  quizQuestionIdx );
   if ( dictCount >=  4) {
      quizCorrectSlot = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      QB.arrayValue(quizChoices, [ quizCorrectSlot]).value = Math.round(  quizQuestionIdx );
      var ___v6205736 = 0; ___l2196902: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v6205736++;   if (___v6205736 % 100 == 0) { await QB.autoLimit(); }
         if ( i !=   quizCorrectSlot) {
            var ___v2188060 = 0; ___l1168370: do { if (QB.halted()) { return; }___v2188060++;   if (___v2188060 % 100 == 0) { await QB.autoLimit(); }
               candidate = Math.round( (QB.func_Int( QB.func_Rnd() *  dictCount))  +  1 );
               duplicate = Math.round(  0 );
               if ( candidate ==   quizQuestionIdx) {
                  duplicate = Math.round(  1 );
               }
               var ___v1920088 = 0; ___l781213: for ( j=  1; (1 > 0) ? ( j <=  i -  1) : ( j >=  i -  1);  j+=1) { if (QB.halted()) { return; } ___v1920088++;   if (___v1920088 % 100 == 0) { await QB.autoLimit(); }
                  if (QB.arrayValue(quizChoices, [ j]).value  ==   candidate) {
                     duplicate = Math.round(  1 );
                  }
               } 
            } while (( duplicate ==   1))
            QB.arrayValue(quizChoices, [ i]).value = Math.round(  candidate );
         }
      } 
   }
}
async function sub_DrawScreen() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var x = 0;  /* INTEGER */ 
   var y = 0;  /* INTEGER */ 
   var btnBg = 0;  /* _UNSIGNED LONG */ var statusBg = 0;  /* _UNSIGNED LONG */ var statusFg = 0;  /* _UNSIGNED LONG */ 
   btnCount = Math.round(  0 );
   QB.sub_Cls(undefined,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub_Line(false,  0 ,   0, false,  735 ,   40,   (QB.func__RGB32(  15,    56,    129)) , 'BF', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  15,    76,    129)));
   QB.sub__PrintString( 12 ,   8,   "TERMS:"  + (QB.func__Trim( (QB.func_Str(  dictCount)))));
   var sndLbl = '';  /* STRING */ 
   if ( soundMuted ==   1) {
      sndLbl = "SND:OFF";
   } else {
      sndLbl = "SND:ON";
   }
   await sub_RegisterBtn(  290,    10,    60,    28,    sndLbl,   "TOGGLE_SOUND" ,   "");
   await sub_RegisterBtn(  450,    10,    55,    28,   "DICT" ,   "MODE_DICT" ,   "");
   await sub_RegisterBtn(  503,    10,    55,    28,   "QUIZ" ,   "MODE_QUIZ" ,   "");
   await sub_RegisterBtn(  557,    10,    55,    28,   "SPELL" ,   "MODE_SPELL" ,   "");
   await sub_RegisterBtn(  611,    10,    55,    28,   "+ADD" ,   "MODE_ADD" ,   "");
   await sub_RegisterBtn(  665,    10,    65,    28,   "GITHUB" ,   "GH_CONFIG" ,   "");
   if ( statusIsError ==   1) {
      statusBg = Math.round( (QB.func__RGB32(  145,    35,    35)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    240,    240)) );
   } else {
      statusBg = Math.round( (QB.func__RGB32(  32,    38,    50)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    215,    100)) );
   }
   QB.sub_Line(false,  20 ,   42, false,  720 ,   65,    statusBg, 'BF', undefined);
   QB.sub_Line(false,  20 ,   42, false,  720 ,   65,   (QB.func__RGB32(  80,    84,    112)) , 'B', undefined);
   QB.sub_Color(  statusFg,    statusBg);
   x = Math.round(  22 );
   y = Math.round(  50 );
   if ( appMode > 1 &  appMode > 5) {
      x = Math.round(  12 );
   }
   if ( appMode > 1 &  appMode > 5) {
      y = Math.round(  22 );
   }
   QB.sub__PrintString( x ,   y,   (QB.func_Left(  statusMsg,    84)));
   ___v7528362: { var ___v2123458 =  appMode; 
      if (___v2123458 ==  1) {___v2643608: { 
      await sub_DrawDictionaryMode();
      } } else if (___v2123458 ==  2) {___v5183001: { 
      await sub_DrawQuizMode();
      } } else if (___v2123458 ==  3) {___v8284426: { 
      await sub_DrawSpellingMode();
      } } else if (___v2123458 ==  4) {___v3696339: { 
      await sub_DrawAddWordMode();
      } } else if (___v2123458 ==  5) {___v2687041: { 
      await sub_DrawGameMode();
    }  } } 
   var textX = 0;  /* INTEGER */ 
   var ___v27859 = 0; ___l1910613: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v27859++;   if (___v27859 % 100 == 0) { await QB.autoLimit(); }
      btnBg = Math.round( (await func_GetButtonColor( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param)) );
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w -  8 ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w -  8 ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    145,    165)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
      if (QB.arrayValue(btns, [ i]).value .action ==  "QUIZ_CHOICE" ) {
         textX = Math.round( QB.arrayValue(btns, [ i]).value .x +  10 );
      } else {
         textX = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w -  8 - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
      }
      QB.sub__PrintString( textX ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   (QB.func_Left( QB.arrayValue(btns, [ i]).value .label,    QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w -  12)  ) / QB.func_Cint(   8)))));
   } 
}
async function sub_DrawDictionaryMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var idx = 0;  /* LONG */ var rowY = 0;  /* INTEGER */ 
   var rowBg = 0;  /* _UNSIGNED LONG */ 
   await sub_DrawVirtualKeyboard(  0);
   QB.sub_Color( (QB.func__RGB32(  190,    215,    240)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub_Line(false,  450 ,   42, false,  735 ,   63,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  450 ,   42, false,  735 ,   63,   (QB.func__RGB32(  80,    200,    120)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   if ((QB.func_Len(  searchQuery))  ==   0) {
      QB.sub__PrintString( 465 ,   45,   "[Type]");
   } else {
      QB.sub__PrintString( 459 ,   45,    searchQuery + "_");
   }
   QB.sub_Color( (QB.func__RGB32(  160,    180,    205)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub__PrintString( 12 ,   25,   "Hits"  + (QB.func_Str(  totalMatches))  + "/"  + (QB.func_Str(  dictCount)));
   await sub_RegisterBtn(  345,    10,    60,    28,   "LISTEN" ,   "PLAY_MORSE" ,   "");
   await sub_RegisterBtn(  403,    10,    50,    28,   "GAME" ,   "TOGGLE_GAME" ,   "");
   await sub_RegisterBtn(  180,    10,    55,    28,   "UP" ,   "SCROLL_UP" ,   "");
   await sub_RegisterBtn(  235,    10,    55,    28,   "DOWN" ,   "SCROLL_DOWN" ,   "");
   QB.sub_Line(false,  20 ,   65, false,  920 ,   135,   (QB.func__RGB32(  30,    35,    45)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   65, false,  920 ,   135,   (QB.func__RGB32(  80,    95,    115)) , 'B', undefined);
   var ___v550793 = 0; ___l5187230: for ( r=  1; (1 > 0) ? ( r <=  LIST_ROWS) : ( r >=  LIST_ROWS);  r+=1) { if (QB.halted()) { return; } ___v550793++;   if (___v550793 % 100 == 0) { await QB.autoLimit(); }
      if ( scrollOffset +  r <=  filteredCount) {
         idx = Math.round( QB.arrayValue(filteredIdx, [ scrollOffset +  r]).value );
         rowY = Math.round(  66 + ( r -  1)  *  35 );
         if ( idx ==   selectedEntry) {
            rowBg = Math.round( (QB.func__RGB32(  45,    95,    150)) );
         } else if ( r %  2 ==   0) {
            rowBg = Math.round( (QB.func__RGB32(  35,    41,    53)) );
         } else {
            rowBg = Math.round( (QB.func__RGB32(  30,    35,    45)) );
         }
         QB.sub_Line(false,  21 ,   rowY, false,  919 ,   rowY +  34,    rowBg, 'BF', undefined);
         QB.sub_Color( (QB.func__RGB32(  255,    230,    140)) ,    rowBg);
         QB.sub__PrintString( 26 ,   rowY +  4,   (QB.func_Left( QB.arrayValue(dict, [ idx]).value .morse,    100)));
         QB.sub_Color( (QB.func__RGB32(  235,    240,    248)) ,    rowBg);
         QB.sub__PrintString( 26 ,   rowY +  19,   (QB.func_Left( QB.arrayValue(dict, [ idx]).value .english,    100)));
         if (QB.arrayValue(dict, [ idx]).value .missed ==   1) {
            QB.sub_Color( (QB.func__RGB32(  255,    120,    120)) ,    rowBg);
            QB.sub__PrintString( 750 ,   rowY +  4,   "[MISSED]");
         } else if (QB.arrayValue(dict, [ idx]).value .weight ==   1) {
            QB.sub_Color( (QB.func__RGB32(  120,    230,    150)) ,    rowBg);
            QB.sub__PrintString( 770 ,   rowY +  4,   "[MASTERED]");
         }
      }
   } 
}
async function sub_DrawQuizMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var slotY = 0;  /* INTEGER */ var mCount = 0;  /* LONG */ var choiceIdx = 0;  /* LONG */ 
   var promptWord = '';  /* STRING */ var choiceText = '';  /* STRING */ var poolLabel = '';  /* STRING */ 
   mCount = Math.round( await func_CountMissedWords() );
   QB.sub_Line(false,  20 ,   90, false,  920 ,   117,   (QB.func__RGB32(  32,    38,    50)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   90, false,  920 ,   117,   (QB.func__RGB32(  75,    90,    110)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  130,    230,    160)) ,   (QB.func__RGB32(  32,    38,    50)));
   QB.sub__PrintString( 12 ,   25,   "SCORE:"  + (QB.func_Str(  quizScore))  + "/"  + (QB.func_Str(  quizTotal)));
   if ( missedOnlyMode ==   1) {
      poolLabel = "POOL: MISSED ("  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   } else {
      poolLabel = "POOL: ALL (Missed:"  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   }
   await sub_RegisterBtn(  280,    45,    220,    23,    poolLabel,   "TOGGLE_POOL" ,   "");
   if ( quizDirection ==   1) {
      await sub_RegisterBtn(  498,    45,    150,    23,   "DIR: MORSE -> ENG" ,   "TOGGLE_DIR" ,   "");
      promptWord = QB.arrayValue(dict, [ quizQuestionIdx]).value .morse;
   } else {
      await sub_RegisterBtn(  498,    45,    150,    23,   "DIR: ENG -> MORSE" ,   "TOGGLE_DIR" ,   "");
      promptWord = QB.arrayValue(dict, [ quizQuestionIdx]).value .english;
   }
   await sub_RegisterBtn(  645,    45,    100,    23,   "RESET STATS" ,   "RESET_STATS" ,   "");
   QB.sub_Color( (QB.func__RGB32(  255,    235,    130)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   92,   (QB.func_Left(  promptWord,    100)));
   await sub_RegisterBtn(  235,    10,    55,    28,   "GAME" ,   "TOGGLE_GAME" ,   "");
   await sub_RegisterBtn(  360,    10,    70,    28,   "LISTEN" ,   "PLAY_MORSE" ,   "");
   if ( quizPickedSlot > 0) {
      await sub_RegisterBtn(  110,    10,    90,    28,   "NEXT Q" ,   "NEXT_Q" ,   "");
   }
   var ___v357299 = 0; ___l3810077: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v357299++;   if (___v357299 % 100 == 0) { await QB.autoLimit(); }
      slotY = Math.round(  130 + ( i -  1)  *  35 );
      choiceIdx = Math.round( QB.arrayValue(quizChoices, [ i]).value );
      if ( quizDirection ==   1) {
         choiceText = (QB.func_Chr(  64 +  i))  + ")  "  + QB.arrayValue(dict, [ choiceIdx]).value .english;
      } else {
         choiceText = (QB.func_Chr(  64 +  i))  + ")  "  + QB.arrayValue(dict, [ choiceIdx]).value .morse;
      }
      await sub_RegisterBtn(  20,    slotY,    920,    22,    choiceText,   "QUIZ_CHOICE" ,   (QB.func__Trim( (QB.func_Str(  i)))));
   } 
}
async function sub_DrawSpellingMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mCount = 0;  /* LONG */ 
   var poolLabel = '';  /* STRING */ var submitLabel = '';  /* STRING */ var hintLabel = '';  /* STRING */ 
   var dirLabel = '';  /* STRING */ var spellPrompt = '';  /* STRING */ var spellCorrectAns = '';  /* STRING */ 
   var boxBorder = 0;  /* _UNSIGNED LONG */ var boxBg = 0;  /* _UNSIGNED LONG */ 
   mCount = Math.round( await func_CountMissedWords() );
   QB.sub_Line(false,  20 ,   90, false,  920 ,   122,   (QB.func__RGB32(  32,    38,    50)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   90, false,  920 ,   122,   (QB.func__RGB32(  75,    90,    110)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  130,    230,    160)) ,   (QB.func__RGB32(  32,    38,    50)));
   QB.sub__PrintString( 12 ,   25,   "SCORE:"  + (QB.func_Str(  quizScore))  + "/"  + (QB.func_Str(  quizTotal)));
   if ( missedOnlyMode ==   1) {
      poolLabel = "MISSED ("  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   } else {
      poolLabel = "ALL(Missed"  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   }
   await sub_RegisterBtn(  110,    12,    120,    25,    poolLabel,   "TOGGLE_POOL" ,   "");
   if ( quizDirection ==   1) {
      dirLabel = "DIR: MORSE -> ENG";
      spellPrompt = QB.arrayValue(dict, [ quizQuestionIdx]).value .morse;
      spellCorrectAns = QB.arrayValue(dict, [ quizQuestionIdx]).value .english;
   } else {
      dirLabel = "DIR: ENG -> MORSE";
      spellPrompt = QB.arrayValue(dict, [ quizQuestionIdx]).value .english;
      spellCorrectAns = QB.arrayValue(dict, [ quizQuestionIdx]).value .morse;
   }
   await sub_RegisterBtn(  395,    45,    190,    23,    dirLabel,   "TOGGLE_DIR" ,   "");
   await sub_RegisterBtn(  588,    45,    55,    23,   "GAME" ,   "TOGGLE_GAME" ,   "");
   await sub_RegisterBtn(  645,    45,    100,    23,   "RESET STATS" ,   "RESET_STATS" ,   "");
   QB.sub_Line(false,  20 ,   75, false,  920 ,   100,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   75, false,  920 ,   100,   (QB.func__RGB32(  95,    150,    210)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    235,    130)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   80,   (QB.func_Left(  spellPrompt,    100)));
   if ( spellChecked ==   0) {
      boxBg = Math.round( (QB.func__RGB32(  38,    44,    56)) );
      boxBorder = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else if ( spellWasCorrect ==   1) {
      boxBg = Math.round( (QB.func__RGB32(  26,    78,    48)) );
      boxBorder = Math.round( (QB.func__RGB32(  80,    220,    120)) );
   } else {
      boxBg = Math.round( (QB.func__RGB32(  92,    34,    34)) );
      boxBorder = Math.round( (QB.func__RGB32(  235,    95,    95)) );
   }
   QB.sub_Line(false,  20 ,   105, false,  920 ,   130,    boxBg, 'BF', undefined);
   QB.sub_Line(false,  20 ,   105, false,  920 ,   130,    boxBorder, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    boxBg);
   if ( spellChecked ==   0) {
      QB.sub__PrintString( 28 ,   110,    spellInput + "_");
   } else {
      QB.sub__PrintString( 28 ,   110,    spellInput);
      if ( spellWasCorrect ==   0) {
         QB.sub_Color( (QB.func__RGB32(  140,    255,    160)) ,    boxBg);
         QB.sub__PrintString( 28 ,   318,   "Correct Answer: "  + (QB.func_Left(  spellCorrectAns,    100)));
      }
   }
   QB.sub__PrintString( 600 ,   80,   "0 ----- 1 .----");
   QB.sub__PrintString( 600 ,   110,   "5 ..... 6 -....");
   await sub_DrawVirtualKeyboard(  1);
   if ( spellChecked ==   0) {
      submitLabel = "CHECK";
   } else {
      submitLabel = "NEXT";
   }
   await sub_RegisterBtn(  400,    10,    55,    28,    submitLabel,   "VK_SUBMIT" ,   "");
   await sub_RegisterBtn(  225,    10,    70,    28,   "LISTEN" ,   "PLAY_MORSE" ,   "");
   if ( spellHintsUsed > 0) {
      hintLabel = "HNT:"  + (QB.func__Trim( (QB.func_Str(  spellHintsUsed))));
   } else {
      hintLabel = "HINT";
   }
   await sub_RegisterBtn(  350,    10,    55,    28,    hintLabel,   "VK_HINT" ,   "");
}
async function sub_DrawAddWordMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var b1 = 0;  /* _UNSIGNED LONG */ var b2 = 0;  /* _UNSIGNED LONG */ 
   if ( addActiveField ==   1) {
      b1 = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else {
      b1 = Math.round( (QB.func__RGB32(  90,    100,    115)) );
   }
   if ( addActiveField ==   2) {
      b2 = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else {
      b2 = Math.round( (QB.func__RGB32(  90,    100,    115)) );
   }
   QB.sub_Line(false,  20 ,   40, false,  920 ,   65,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   40, false,  920 ,   65,    b1, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   if ( addActiveField ==   1) {
      QB.sub__PrintString( 32 ,   45,    addMorse + "_");
   } else {
      QB.sub__PrintString( 32 ,   45,    addMorse);
   }
   QB.sub_Line(false,  20 ,   70, false,  920 ,   95,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   70, false,  920 ,   95,    b2, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   if ( addActiveField ==   2) {
      QB.sub__PrintString( 32 ,   75,    addEnglish + "_");
   } else {
      QB.sub__PrintString( 32 ,   75,    addEnglish);
   }
   await sub_DrawVirtualKeyboard(  1);
   await sub_RegisterBtn(  355,    10,    52,    28,   "SYNC" ,   "SAVE_NEW_WORD" ,   "");
}
async function sub_StartNewGame() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   gameActive = Math.round(  1 );
   gameOver = Math.round(  0 );
   gamePaused = Math.round(  0 );
   gameScore = Math.round(  0 );
   gameLives = Math.round(  3 );
   gameWave = Math.round(  1 );
   gameInput = "";
   boomTimer = Math.round(  0 );
   statusIsError = Math.round(  0 );
   statusMsg = "Tap . - / SPACE to detonate word bombs!";
   await sub_SpawnNextGameBomb();
}
async function func_GetPlaneAltitudeY() {
if (QB.halted()) { return; }; 
var GetPlaneAltitudeY = null;
/* implicit variables: */ 
   var dropRows = 0;  /* INTEGER */ var py = 0;  /* INTEGER */ 
   dropRows = Math.round(   QB.func_Fix(QB.func_Cint(gameScore ) / QB.func_Cint(   5)) );
   py = Math.round(  90 +  dropRows *  18 );
   if ( py > 160) {
      py = Math.round(  160 );
   }
   GetPlaneAltitudeY = Math.round(  py );
return GetPlaneAltitudeY;
}
async function sub_SpawnNextGameBomb() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* LONG */ var totalWeight = 0;  /* LONG */ var roll = 0;  /* LONG */ var running = 0;  /* LONG */ var mCount = 0;  /* LONG */ 
   var wordLen = 0;  /* INTEGER */ 
   if ( dictCount < 1) {
      return;
   }
   gameInput = "";
   spellHintsUsed = Math.round(  0 );
   mCount = Math.round( await func_CountMissedWords() );
   if ( missedOnlyMode ==   1 &  mCount ==   0) {
      missedOnlyMode = Math.round(  0 );
   }
   totalWeight = Math.round(  0 );
   var ___v9516727 = 0; ___l8615415: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v9516727++;   if (___v9516727 % 100 == 0) { await QB.autoLimit(); }
      if ( missedOnlyMode ==   0 | QB.arrayValue(dict, [ i]).value .missed ==   1) {
         if ( i !=   lastQuestionIdx |  dictCount ==   1 | ( missedOnlyMode ==   1 &  mCount ==   1) ) {
            totalWeight = Math.round(  totalWeight + QB.arrayValue(dict, [ i]).value .weight );
         }
      }
   } 
   roll = Math.round( (QB.func_Int( QB.func_Rnd() *  totalWeight))  +  1 );
   running = Math.round(  0 );
   gameWordIdx = Math.round(  1 );
   var ___v5059488 = 0; ___l1660812: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v5059488++;   if (___v5059488 % 100 == 0) { await QB.autoLimit(); }
      if ( missedOnlyMode ==   0 | QB.arrayValue(dict, [ i]).value .missed ==   1) {
         if ( i !=   lastQuestionIdx |  dictCount ==   1 | ( missedOnlyMode ==   1 &  mCount ==   1) ) {
            running = Math.round(  running + QB.arrayValue(dict, [ i]).value .weight );
            if ( roll <=  running) {
               gameWordIdx = Math.round(  i );
               break ___l1660812;
            }
         }
      }
   } 
   lastQuestionIdx = Math.round(  gameWordIdx );
   planeDir = Math.round(  - 1 );
   planeX =  500;
   bombDropX =  240 + (QB.func_Int( QB.func_Rnd() *  460));
   bombActive = Math.round(  0 );
   bombX =  planeX;
   bombY = await func_GetPlaneAltitudeY() +  14;
   wordLen = Math.round( (QB.func_Len( (QB.func__Trim( QB.arrayValue(dict, [ gameWordIdx]).value .morse))))  +  100 );
   if ( wordLen < 4) {
      wordLen = Math.round(  4 );
   }
   bombSpeed = ( 0.35 + ( gameWave -  1)  *  0.04)  * ( 10 /  wordLen);
   if ( bombSpeed > 0.16) {
      bombSpeed =  0.16;
   }
}
async function sub_CheckGameDetonation() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var userClean = '';  /* STRING */ var targetClean = '';  /* STRING */ 
   var prevTier = 0;  /* INTEGER */ var newTier = 0;  /* INTEGER */ 
   if ( bombActive ==   0 |  gameOver ==   1) {
      return;
   }
   userClean = (QB.func__Trim(  gameInput));
   targetClean = (QB.func__Trim( QB.arrayValue(dict, [ gameWordIdx]).value .morse));
   if ( userClean ==   targetClean) {
      prevTier = Math.round(   QB.func_Fix(QB.func_Cint(gameScore ) / QB.func_Cint(   5)) );
      gameScore = Math.round(  gameScore +  1 );
      newTier = Math.round(   QB.func_Fix(QB.func_Cint(gameScore ) / QB.func_Cint(   5)) );
      gameWave = Math.round(  gameWave +  1 );
      await sub_RecordMasteryResult(  gameWordIdx,    1);
      boomTimer = Math.round(  28 );
      boomX =  bombX;
      boomY =  bombY;
      boomSuccess = Math.round(  1 );
      await sub_PlayBombSound(  1);
      bombActive = Math.round(  0 );
      statusIsError = Math.round(  0 );
      if ( newTier > prevTier) {
         statusMsg = "DETONATED! Plane descending lower! ("  +  targetClean + ")";
      } else {
         statusMsg = "DETONATED! "  + QB.arrayValue(dict, [ gameWordIdx]).value .english + " = "  +  targetClean;
      }
      await sub_SpawnNextGameBomb();
   }
}
async function sub_TriggerGameMiss() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   bombActive = Math.round(  0 );
   gameLives = Math.round(  gameLives -  1 );
   await sub_RecordMasteryResult(  gameWordIdx,    0);
   boomTimer = Math.round(  35 );
   boomX =  bombX;
   boomY =  350;
   boomSuccess = Math.round(  0 );
   await sub_PlayBombSound(  0);
   statusIsError = Math.round(  1 );
   statusMsg = "IMPACT! "  + QB.arrayValue(dict, [ gameWordIdx]).value .english + " was: "  + QB.arrayValue(dict, [ gameWordIdx]).value .morse;
   if ( gameLives <=  0) {
      gameLives = Math.round(  0 );
      gameOver = Math.round(  1 );
      statusMsg = "GAME OVER! Score:"  + (QB.func_Str(  gameScore))  + " | Ans: "  + QB.arrayValue(dict, [ gameWordIdx]).value .morse;
   } else {
      await sub_SpawnNextGameBomb();
   }
}
async function sub_UpdateGameMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var startBombY = 0;  /* INTEGER */ 
   if ( gamePaused ==   1) {
      return;
   }
   if ( boomTimer > 0) {
      boomTimer = Math.round(  boomTimer -  1 );
   }
   if ( gameOver ==   1) {
      return;
   }
   startBombY = Math.round( await func_GetPlaneAltitudeY() +  14 );
   planeX =  planeX + ( planeDir *  3.4);
   if ( planeDir ==   1) {
      if ( bombActive ==   0 &  planeX >=  bombDropX) {
         bombActive = Math.round(  1 );
         bombX =  planeX;
         bombY =  startBombY;
      }
      if ( planeX > 620) {
         planeX =  620;
      }
   } else {
      if ( bombActive ==   0 &  planeX <=  bombDropX) {
         bombActive = Math.round(  1 );
         bombX =  planeX;
         bombY =  startBombY;
      }
      if ( planeX < -  30) {
         planeX =  -  30;
      }
   }
   if ( bombActive ==   1) {
      bombY =  bombY +  bombSpeed;
      if ( bombY >=  300) {
         await sub_TriggerGameMiss();
      }
   }
}
async function sub_CommitGameInput() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var userClean = '';  /* STRING */ var targetClean = '';  /* STRING */ 
   var prevTier = 0;  /* INTEGER */ var newTier = 0;  /* INTEGER */ 
   if ( gameOver ==   1) {
      return;
   }
   userClean = (QB.func__Trim(  gameInput));
   targetClean = (QB.func__Trim( QB.arrayValue(dict, [ gameWordIdx]).value .morse));
   if ( userClean ==   targetClean) {
      prevTier = Math.round(   QB.func_Fix(QB.func_Cint(gameScore ) / QB.func_Cint(   5)) );
      gameScore = Math.round(  gameScore +  1 );
      newTier = Math.round(   QB.func_Fix(QB.func_Cint(gameScore ) / QB.func_Cint(   5)) );
      gameWave = Math.round(  gameWave +  1 );
      await sub_RecordMasteryResult(  gameWordIdx,    1);
      boomTimer = Math.round(  28 );
      boomX =  bombX;
      boomY =  bombY;
      boomSuccess = Math.round(  1 );
      bombActive = Math.round(  0 );
      statusIsError = Math.round(  0 );
      if ( newTier > prevTier) {
         statusMsg = "DETONATED! Plane descending lower! ("  +  targetClean + ")";
      } else {
         statusMsg = "DETONATED! "  + QB.arrayValue(dict, [ gameWordIdx]).value .english + " = "  +  targetClean;
      }
      await sub_SpawnNextGameBomb();
   } else {
      await sub_TriggerGameMiss();
   }
}
async function sub_DrawGameMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var bx = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ var px = 0;  /* INTEGER */ var py = 0;  /* INTEGER */ 
   var wordLbl = '';  /* STRING */ var boxW = 0;  /* INTEGER */ var poolLabel = '';  /* STRING */ var mCount = 0;  /* LONG */ var hintLabel = '';  /* STRING */ 
   var r = 0;  /* INTEGER */ 
   if ( spellHintsUsed > 0) {
      hintLabel = "HINT"  + (QB.func__Trim( (QB.func_Str(  spellHintsUsed))));
   } else {
      hintLabel = "HINT";
   }
   await sub_RegisterBtn(  170,    10,    50,    28,    hintLabel,   "VK_HINT" ,   "");
   await sub_RegisterBtn(  210,    10,    55,    28,   "PAUSE" ,   "GAME_PAUSE" ,   "");
   mCount = Math.round( await func_CountMissedWords() );
   if ( missedOnlyMode ==   1) {
      poolLabel = "POOL: MISSED ("  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   } else {
      poolLabel = "POOL: ALL ("  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   }
   QB.sub_Color( (QB.func__RGB32(  130,    230,    160)) ,   (QB.func__RGB32(  15,    56,    129)));
   QB.sub__PrintString( 12 ,   25,   "PTS:"  + (QB.func__Trim( (QB.func_Str(  gameScore))))  + " LIVES:"  + (QB.func__Trim( (QB.func_Str(  gameLives)))));
   await sub_RegisterBtn(  260,    10,    150,    28,    poolLabel,   "TOGGLE_POOL" ,   "");
   QB.sub_Line(false,  20 ,   70, false,  670 ,   312,   (QB.func__RGB32(  18,    28,    46)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   70, false,  670 ,   312,   (QB.func__RGB32(  80,    115,    160)) , 'B', undefined);
   if ( gameOver ==   0) {
      await sub_RegisterBtn(  21,    287,    657,    10,   "" ,   "GAME_COMMIT" ,   "");
   } else {
      QB.sub_Line(false,  21 ,   287, false,  650 ,   296,   (QB.func__RGB32(  55,    120,    65)) , 'BF', undefined);
      QB.sub_Line(false,  21 ,   287, false,  650 ,   287,   (QB.func__RGB32(  120,    220,    130)), undefined, undefined);
   }
   px = Math.round( (QB.func_Int(  planeX)) );
   py = Math.round( await func_GetPlaneAltitudeY() );
   if ( px >=  35 &  px <=  725) {
      if ( planeDir ==   1) {
         QB.sub_Line(false,  px -  22 ,   py -  4, false,  px +  22 ,   py +  4,   (QB.func__RGB32(  190,    210,    235)) , 'BF', undefined);
         QB.sub_Line(false,  px -  26 ,   py -  11, false,  px -  16 ,   py,   (QB.func__RGB32(  140,    175,    220)) , 'BF', undefined);
         QB.sub_Line(false,  px -  4 ,   py -  10, false,  px +  8 ,   py +  10,   (QB.func__RGB32(  120,    155,    205)) , 'BF', undefined);
         QB.sub_Line(false,  px +  22 ,   py -  2, false,  px +  28 ,   py +  2,   (QB.func__RGB32(  255,    210,    90)) , 'BF', undefined);
      } else {
         QB.sub_Line(false,  px -  22 ,   py -  4, false,  px +  22 ,   py +  4,   (QB.func__RGB32(  190,    210,    235)) , 'BF', undefined);
         QB.sub_Line(false,  px +  16 ,   py -  11, false,  px +  26 ,   py,   (QB.func__RGB32(  140,    175,    220)) , 'BF', undefined);
         QB.sub_Line(false,  px -  8 ,   py -  10, false,  px +  4 ,   py +  10,   (QB.func__RGB32(  120,    155,    205)) , 'BF', undefined);
         QB.sub_Line(false,  px -  28 ,   py -  2, false,  px -  22 ,   py +  2,   (QB.func__RGB32(  255,    210,    90)) , 'BF', undefined);
      }
   }
   if ( bombActive ==   1 &  gameOver ==   0) {
      bx = Math.round( (QB.func_Int(  bombX)) );
      by = Math.round( (QB.func_Int(  bombY)) );
      wordLbl = (QB.func_Left( (QB.func__Trim( QB.arrayValue(dict, [ gameWordIdx]).value .english)) ,    36));
      boxW = Math.round( (QB.func_Len(  wordLbl))  *  8 +  20 );
      if ( boxW < 76) {
         boxW = Math.round(  76 );
      }
      if ( bx - QB.func_Fix(QB.func_Cint(  boxW ) / QB.func_Cint(   2)) < 26) {
         bx = Math.round(  26 +   QB.func_Fix(QB.func_Cint(boxW ) / QB.func_Cint(   2)) );
      }
      if ( bx +   QB.func_Fix(QB.func_Cint(boxW ) / QB.func_Cint(   2)) > 724) {
         bx = Math.round(  720 - QB.func_Fix(QB.func_Cint(  boxW ) / QB.func_Cint(   2)) );
      }
      QB.sub_Line(false,  bx -  8 ,   by -  22, false,  bx +  8 ,   by -  14,   (QB.func__RGB32(  220,    85,    75)) , 'BF', undefined);
      QB.sub_Line(false,  bx - QB.func_Fix(QB.func_Cint(  boxW ) / QB.func_Cint(   2)) ,   by -  14, false,  bx +   QB.func_Fix(QB.func_Cint(boxW ) / QB.func_Cint(   2)) ,   by +  10,   (QB.func__RGB32(  175,    48,    48)) , 'BF', undefined);
      QB.sub_Line(false,  bx - QB.func_Fix(QB.func_Cint(  boxW ) / QB.func_Cint(   2)) ,   by -  14, false,  bx +   QB.func_Fix(QB.func_Cint(boxW ) / QB.func_Cint(   2)) ,   by +  10,   (QB.func__RGB32(  255,    215,    110)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  175,    48,    48)));
      QB.sub__PrintString( bx - QB.func_Fix(QB.func_Cint( ((QB.func_Len(  wordLbl))  *  8)  ) / QB.func_Cint(   2)) ,   by -  10,    wordLbl);
   }
   if ( boomTimer > 0) {
      r = Math.round( ( 36 -  boomTimer)  *  2 );
      if ( boomSuccess ==   1) {
         QB.sub_Circle(false,  boomX ,   boomY,    r ,  (QB.func__RGB32(  110,    255,    150)));
         QB.sub_Circle(false,  boomX ,   boomY,     QB.func_Fix(QB.func_Cint(r ) / QB.func_Cint(   2)) ,  (QB.func__RGB32(  255,    240,    120)));
      } else {
         QB.sub_Circle(false,  boomX ,   boomY,    r ,  (QB.func__RGB32(  255,    95,    75)));
         QB.sub_Circle(false,  boomX ,   boomY,     QB.func_Fix(QB.func_Cint(r ) / QB.func_Cint(   2)) ,  (QB.func__RGB32(  255,    180,    60)));
      }
   }
   QB.sub_Line(false,  20 ,   300, false,  670 ,   328,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   300, false,  670 ,   328,   (QB.func__RGB32(  80,    200,    120)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    235,    130)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 30 ,   302,   "MORSE INPUT: "  +  gameInput + "_");
   if ( gameOver ==   0) {
      await sub_RegisterBtn(  670,    90,    70,    40,   ". (DIT)" ,   "GAME_KEY" ,   ".");
      await sub_RegisterBtn(  670,    140,    70,    40,   "- (DAH)" ,   "GAME_KEY" ,   "-");
      await sub_RegisterBtn(  670,    190,    70,    40,   "SPACE" ,   "GAME_KEY" ,   " ");
      await sub_RegisterBtn(  670,    240,    70,    40,   "/" ,   "GAME_KEY" ,   "/");
      await sub_RegisterBtn(  670,    290,    70,    40,   "BKSP" ,   "GAME_KEY" ,   "BKSP");
      await sub_RegisterBtn(  670,    40,    70,    40,   "CLEAR" ,   "GAME_KEY" ,   "CLEAR");
   } else {
      await sub_RegisterBtn(  320,    230,    300,    50,   "PLAY AGAIN" ,   "GAME_RESTART" ,   "");
   }
}
async function sub_DrawVirtualKeyboard(includeSwitch/*INTEGER*/) {
if (QB.halted()) { return; }; includeSwitch = Math.round(includeSwitch); 
/* implicit variables: */ 
   var col = 0;  /* INTEGER */ var keyLbl = '';  /* STRING */ 
   var r1 = QB.initArray([{l: 1,u: 11}], '');  /* STRING */ var r2 = QB.initArray([{l: 1,u: 10}], '');  /* STRING */ var r3 = QB.initArray([{l: 1,u: 10}], '');  /* STRING */ var r4 = QB.initArray([{l: 1,u: 9}], '');  /* STRING */ var r1M = QB.initArray([{l: 1,u: 11}], '');  /* STRING */ var r2M = QB.initArray([{l: 1,u: 10}], '');  /* STRING */ var r3M = QB.initArray([{l: 1,u: 10}], '');  /* STRING */ var r4M = QB.initArray([{l: 1,u: 9}], '');  /* STRING */ 
   QB.arrayValue(r1, [ 1]).value = (QB.func_Chr(  160));
   QB.arrayValue(r1M, [ 1]).value = "._";
   QB.arrayValue(r1, [ 2]).value = (QB.func_Chr(  130));
   QB.arrayValue(r1M, [ 2]).value = ".";
   QB.arrayValue(r1, [ 3]).value = (QB.func_Chr(  161));
   QB.arrayValue(r1M, [ 3]).value = "..";
   QB.arrayValue(r1, [ 4]).value = (QB.func_Chr(  162));
   QB.arrayValue(r1M, [ 4]).value = "---";
   QB.arrayValue(r1, [ 5]).value = (QB.func_Chr(  163));
   QB.arrayValue(r1M, [ 5]).value = "..-";
   QB.arrayValue(r1, [ 6]).value = (QB.func_Chr(  129));
   QB.arrayValue(r1M, [ 6]).value = "..-";
   QB.arrayValue(r1, [ 7]).value = (QB.func_Chr(  164));
   QB.arrayValue(r1M, [ 7]).value = "--.--";
   QB.arrayValue(r1, [ 8]).value = (QB.func_Chr(  168));
   QB.arrayValue(r1M, [ 8]).value = "..--..";
   QB.arrayValue(r1, [ 9]).value = (QB.func_Chr(  173));
   QB.arrayValue(r1M, [ 9]).value = "-.-.--";
   QB.arrayValue(r1, [ 10]).value = "-";
   QB.arrayValue(r1M, [ 10]).value = "";
   QB.arrayValue(r1, [ 11]).value = "'";
   QB.arrayValue(r1M, [ 11]).value = "";
   var ___v7915529 = 0; ___l2245664: for ( col=  1; (1 > 0) ? ( col <=  11) : ( col >=  11);  col+=1) { if (QB.halted()) { return; } ___v7915529++;   if (___v7915529 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r1, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToMorseUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  60,    135,    65,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r1, [ col]).value);
      QB.sub__PrintString( 20 + ( col -  1)  *  60 ,   175,   QB.arrayValue(r1M, [ col]).value);
   } 
   QB.arrayValue(r2, [ 1]).value = "q";
   QB.arrayValue(r2M, [ 1]).value = "--.-";
   QB.arrayValue(r2, [ 2]).value = "w";
   QB.arrayValue(r2M, [ 2]).value = ".--";
   QB.arrayValue(r2, [ 3]).value = "e";
   QB.arrayValue(r2M, [ 3]).value = ".";
   QB.arrayValue(r2, [ 4]).value = "r";
   QB.arrayValue(r2M, [ 4]).value = ".-.";
   QB.arrayValue(r2, [ 5]).value = "t";
   QB.arrayValue(r2M, [ 5]).value = "-";
   QB.arrayValue(r2, [ 6]).value = "y";
   QB.arrayValue(r2M, [ 6]).value = "-.--";
   QB.arrayValue(r2, [ 7]).value = "u";
   QB.arrayValue(r2M, [ 7]).value = "..-";
   QB.arrayValue(r2, [ 8]).value = "i";
   QB.arrayValue(r2M, [ 8]).value = "..";
   QB.arrayValue(r2, [ 9]).value = "o";
   QB.arrayValue(r2M, [ 9]).value = "---";
   QB.arrayValue(r2, [ 10]).value = "p";
   QB.arrayValue(r2M, [ 10]).value = ".--.";
   var ___v5360622 = 0; ___l1095753: for ( col=  1; (1 > 0) ? ( col <=  10) : ( col >=  10);  col+=1) { if (QB.halted()) { return; } ___v5360622++;   if (___v5360622 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r2, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToMorseUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  60,    193,    65,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r2, [ col]).value);
      QB.sub__PrintString( 20 + ( col -  1)  *  60 ,   233,   QB.arrayValue(r2M, [ col]).value);
   } 
   QB.arrayValue(r3, [ 1]).value = "a";
   QB.arrayValue(r3M, [ 1]).value = ".-";
   QB.arrayValue(r3, [ 2]).value = "s";
   QB.arrayValue(r3M, [ 2]).value = "...";
   QB.arrayValue(r3, [ 3]).value = "d";
   QB.arrayValue(r3M, [ 3]).value = "-..";
   QB.arrayValue(r3, [ 4]).value = "f";
   QB.arrayValue(r3M, [ 4]).value = "..-.";
   QB.arrayValue(r3, [ 5]).value = "g";
   QB.arrayValue(r3M, [ 5]).value = "--.";
   QB.arrayValue(r3, [ 6]).value = "h";
   QB.arrayValue(r3M, [ 6]).value = "....";
   QB.arrayValue(r3, [ 7]).value = "j";
   QB.arrayValue(r3M, [ 7]).value = ".---";
   QB.arrayValue(r3, [ 8]).value = "k";
   QB.arrayValue(r3M, [ 8]).value = "-.-";
   QB.arrayValue(r3, [ 9]).value = "l";
   QB.arrayValue(r3M, [ 9]).value = ".-..";
   QB.arrayValue(r3, [ 10]).value = (QB.func_Chr(  164));
   QB.arrayValue(r3M, [ 10]).value = "--.--";
   var ___v3032967 = 0; ___l8024389: for ( col=  1; (1 > 0) ? ( col <=  10) : ( col >=  10);  col+=1) { if (QB.halted()) { return; } ___v3032967++;   if (___v3032967 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r3, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToMorseUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  60,    251,    65,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r3, [ col]).value);
      QB.sub__PrintString( 20 + ( col -  1)  *  60 ,   295,   QB.arrayValue(r3M, [ col]).value);
   } 
   QB.arrayValue(r4, [ 1]).value = "z";
   QB.arrayValue(r4M, [ 1]).value = "--..";
   QB.arrayValue(r4, [ 2]).value = "x";
   QB.arrayValue(r4M, [ 2]).value = "-..-";
   QB.arrayValue(r4, [ 3]).value = "c";
   QB.arrayValue(r4M, [ 3]).value = "-.-.";
   QB.arrayValue(r4, [ 4]).value = "v";
   QB.arrayValue(r4M, [ 4]).value = "...-";
   QB.arrayValue(r4, [ 5]).value = "b";
   QB.arrayValue(r4M, [ 5]).value = "-...";
   QB.arrayValue(r4, [ 6]).value = "n";
   QB.arrayValue(r4M, [ 6]).value = "-.";
   QB.arrayValue(r4, [ 7]).value = "m";
   QB.arrayValue(r4M, [ 7]).value = "--";
   QB.arrayValue(r4, [ 8]).value = ",";
   QB.arrayValue(r4M, [ 8]).value = "--..--";
   QB.arrayValue(r4, [ 9]).value = ".";
   QB.arrayValue(r4M, [ 9]).value = ".-.-.-";
   var ___v3082602 = 0; ___l882600: for ( col=  1; (1 > 0) ? ( col <=  9) : ( col >=  9);  col+=1) { if (QB.halted()) { return; } ___v3082602++;   if (___v3082602 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r4, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToMorseUpper(  keyLbl));
      }
      await sub_RegisterBtn(  80 + ( col -  1)  *  60,    309,    65,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r4, [ col]).value);
      QB.sub__PrintString( 80 + ( col -  1)  *  60 ,   349,   QB.arrayValue(r4M, [ col]).value);
   } 
   await sub_RegisterBtn(  680,    135,    65,    40,   "BKSP" ,   "VK_BKSP" ,   "");
   await sub_RegisterBtn(  680,    193,    65,    40,   "SPACE" ,   "VK_SPACE" ,   "");
   if ( includeSwitch ==   1) {
      await sub_RegisterBtn(  680,    251,    65,    40,   "NEXT" ,   "VK_SWITCH" ,   "");
   } else {
      await sub_RegisterBtn(  680,    251,    65,    40,   "CLEAR" ,   "VK_CLEAR" ,   "");
   }
   await sub_RegisterBtn(  680,    309,    65,    40,   "CLEAR" ,   "VK_CLEAR" ,   "");
   await sub_RegisterBtn(  20,    309,    60,    40,   "SHIFT" ,   "VK_SHIFT" ,   "");
   await sub_RegisterBtn(  621,    193,    50,    40,   "(" ,   "VK_CHAR" ,   "(");
   await sub_RegisterBtn(  621,    251,    50,    40,   ")" ,   "VK_CHAR" ,   ")");
   await sub_RegisterBtn(  621,    309,    50,    40,   "/" ,   "VK_CHAR" ,   "/");
}
async function sub_RegisterBtn(x/*INTEGER*/,y/*INTEGER*/,w/*INTEGER*/,h/*INTEGER*/,lbl/*STRING*/,act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); 
/* implicit variables: */ 
   btnCount = Math.round(  btnCount +  1 );
   QB.arrayValue(btns, [ btnCount]).value .x = Math.round(  x );
   QB.arrayValue(btns, [ btnCount]).value .y = Math.round(  y );
   QB.arrayValue(btns, [ btnCount]).value .w = Math.round(  w );
   QB.arrayValue(btns, [ btnCount]).value .h = Math.round(  h );
   QB.arrayValue(btns, [ btnCount]).value .label =  lbl;
   QB.arrayValue(btns, [ btnCount]).value .action =  act;
   QB.arrayValue(btns, [ btnCount]).value .param =  prm;
}
async function func_GetButtonColor(act/*STRING*/,param/*STRING*/) {
if (QB.halted()) { return; }; 
var GetButtonColor = null;
/* implicit variables: */ 
   var slot = 0;  /* INTEGER */ 
   ___v7516135: { var ___v6110892 =  act; 
      if (___v6110892 == "MODE_DICT"  || ___v6110892 ==   "TOGGLE_SPAN") {___v3705068: { 
      if ( appMode ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v6110892 == "TOGGLE_GAME") {___v8299279: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  195,    115,    25)) );
      } } else if (___v6110892 == "MODE_QUIZ") {___v1908614: { 
      if ( appMode ==   2) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v6110892 == "MODE_SPELL") {___v8279706: { 
      if ( appMode ==   3) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v6110892 == "MODE_ADD") {___v9444140: { 
      if ( appMode ==   4) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v6110892 == "GH_CONFIG") {___v9492710: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  95,    65,    155)) );
      } } else if (___v6110892 == "TOGGLE_POOL") {___v5596389: { 
      if ( missedOnlyMode ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  195,    105,    25)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  45,    105,    165)) );
      }
      } } else if (___v6110892 == "TOGGLE_DIR"  || ___v6110892 ==   "VK_SWITCH") {___v7912182: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  45,    105,    165)) );
      } } else if (___v6110892 == "BKSP_SEARCH"  || ___v6110892 ==   "CLEAR_SEARCH"  || ___v6110892 ==   "RESET_STATS"  || ___v6110892 ==   "VK_BKSP"  || ___v6110892 ==   "VK_CLEAR") {___v959311: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  150,    55,    55)) );
      } } else if (___v6110892 == "GAME_COMMIT") {___v6209402: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  55,    120,    65)) );
      } } else if (___v6110892 == "GAME_KEY") {___v4159691: { 
      if ( param ==  "BKSP"  |  param ==  "CLEAR" ) {
         GetButtonColor = Math.round( (QB.func__RGB32(  150,    55,    55)) );
      } else if ( param ==  " " ) {
         GetButtonColor = Math.round( (QB.func__RGB32(  45,    105,    165)) );
      } else if ( param ==  "/" ) {
         GetButtonColor = Math.round( (QB.func__RGB32(  145,    95,    35)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      }
      } } else if (___v6110892 == "GAME_PAUSE") {___v8582140: { 
      if ( gamePaused ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  215,    140,    25)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v6110892 == "VK_HINT") {___v2369846: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  175,    115,    25)) );
      } } else if (___v6110892 == "VK_SHIFT") {___v4216568: { 
      if ( spellShiftOn ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  215,    140,    25)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  60,    70,    88)) );
      }
      } } else if (___v6110892 == "VK_SUBMIT"  || ___v6110892 ==   "NEXT_Q"  || ___v6110892 ==   "SAVE_NEW_WORD"  || ___v6110892 ==   "GAME_RESTART"  || ___v6110892 ==   "VK_SPACE") {___v5921883: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } } else if (___v6110892 == "VK_CHAR") {___v8444489: { 
      if ( param ==  "-"  |  param ==  "."  |  param ==  "/" ) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  55,    65,    82)) );
      }
      } } else if (___v6110892 == "QUIZ_CHOICE") {___v9836021: { 
      slot = Math.round( (QB.func_Val(  param)) );
      if ( quizPickedSlot ==   0) {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    60,    74)) );
      } else if ( slot ==   quizCorrectSlot) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    145,    74)) );
      } else if ( slot ==   quizPickedSlot) {
         GetButtonColor = Math.round( (QB.func__RGB32(  165,    48,    48)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  42,    48,    60)) );
      }
      } } else if (___v6110892 == "TOGGLE_SOUND") {___v3158374: { 
      if ( soundMuted ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  150,    55,    55)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      }
      } } else if (___v6110892 == "PLAY_MORSE") {___v7575471: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  45,    105,    165)) );
      } } else { ___v546714: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  55,    65,    82)) );
    }  } } 
return GetButtonColor;
}
async function func_ToMorseUpper(ch/*STRING*/) {
if (QB.halted()) { return; }; 
var ToMorseUpper = null;
/* implicit variables: */ 
   ___v6712186: { var ___v4840382 =  ch; 
      if (___v4840382 == "á"  || ___v4840382 ==   (QB.func_Chr(  160))) {___v3713350: { 
      ToMorseUpper = (QB.func_Chr(  181));
      } } else if (___v4840382 == "é"  || ___v4840382 ==   (QB.func_Chr(  130))) {___v4235128: { 
      ToMorseUpper = (QB.func_Chr(  144));
      } } else if (___v4840382 == "í"  || ___v4840382 ==   (QB.func_Chr(  161))) {___v9968987: { 
      ToMorseUpper = (QB.func_Chr(  214));
      } } else if (___v4840382 == "ó"  || ___v4840382 ==   (QB.func_Chr(  162))) {___v5244827: { 
      ToMorseUpper = (QB.func_Chr(  224));
      } } else if (___v4840382 == "ú"  || ___v4840382 ==   (QB.func_Chr(  163))) {___v8860056: { 
      ToMorseUpper = (QB.func_Chr(  233));
      } } else if (___v4840382 == "ü"  || ___v4840382 ==   (QB.func_Chr(  129))) {___v9061123: { 
      ToMorseUpper = (QB.func_Chr(  154));
      } } else if (___v4840382 == "ñ"  || ___v4840382 ==   (QB.func_Chr(  164))) {___v7192662: { 
      ToMorseUpper = (QB.func_Chr(  165));
      } } else { ___v968821: { 
      ToMorseUpper = (QB.func_UCase(  ch));
    }  } } 
return ToMorseUpper;
}
async function func_ToMorseLower(txt/*STRING*/) {
if (QB.halted()) { return; }; 
var ToMorseLower = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var c = '';  /* STRING */ var outStr = '';  /* STRING */ 
   outStr = "";
   var ___v1187419 = 0; ___l2003016: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  txt))) : ( i >= (QB.func_Len(  txt)));  i+=1) { if (QB.halted()) { return; } ___v1187419++;   if (___v1187419 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  txt,    i,    1));
      ___v5598645: { var ___v8648248 =  c; 
         if (___v8648248 == "Á"  || ___v8648248 ==   (QB.func_Chr(  181))) {___v3623797: { 
         outStr =  outStr + (QB.func_Chr(  160));
         } } else if (___v8648248 == "É"  || ___v8648248 ==   (QB.func_Chr(  144))) {___v2294313: { 
         outStr =  outStr + (QB.func_Chr(  130));
         } } else if (___v8648248 == "Í"  || ___v8648248 ==   (QB.func_Chr(  214))) {___v9919851: { 
         outStr =  outStr + (QB.func_Chr(  161));
         } } else if (___v8648248 == "Ó"  || ___v8648248 ==   (QB.func_Chr(  224))) {___v506980: { 
         outStr =  outStr + (QB.func_Chr(  162));
         } } else if (___v8648248 == "Ú"  || ___v8648248 ==   (QB.func_Chr(  233))) {___v5229358: { 
         outStr =  outStr + (QB.func_Chr(  163));
         } } else if (___v8648248 == "Ü"  || ___v8648248 ==   (QB.func_Chr(  154))) {___v985931: { 
         outStr =  outStr + (QB.func_Chr(  129));
         } } else if (___v8648248 == "Ñ"  || ___v8648248 ==   (QB.func_Chr(  165))) {___v5820094: { 
         outStr =  outStr + (QB.func_Chr(  164));
         } } else { ___v9380960: { 
         outStr =  outStr + (QB.func_LCase(  c));
       }  } } 
   } 
   ToMorseLower =  outStr;
return ToMorseLower;
}
async function func_StripAccentsLower(txt/*STRING*/) {
if (QB.halted()) { return; }; 
var StripAccentsLower = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var c = '';  /* STRING */ var outStr = '';  /* STRING */ 
   outStr = "";
   var ___v6696478 = 0; ___l1383297: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  txt))) : ( i >= (QB.func_Len(  txt)));  i+=1) { if (QB.halted()) { return; } ___v6696478++;   if (___v6696478 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  txt,    i,    1));
      ___v3378422: { var ___v8671363 =  c; 
         if (___v8671363 == "á"  || ___v8671363 ==   "Á"  || ___v8671363 ==   (QB.func_Chr(  160))  || ___v8671363 ==   (QB.func_Chr(  181))) {___v4237103: { 
         outStr =  outStr + "a";
         } } else if (___v8671363 == "é"  || ___v8671363 ==   "É"  || ___v8671363 ==   (QB.func_Chr(  130))  || ___v8671363 ==   (QB.func_Chr(  144))) {___v6096486: { 
         outStr =  outStr + "e";
         } } else if (___v8671363 == "í"  || ___v8671363 ==   "Í"  || ___v8671363 ==   (QB.func_Chr(  161))  || ___v8671363 ==   (QB.func_Chr(  214))) {___v9087062: { 
         outStr =  outStr + "i";
         } } else if (___v8671363 == "ó"  || ___v8671363 ==   "Ó"  || ___v8671363 ==   (QB.func_Chr(  162))  || ___v8671363 ==   (QB.func_Chr(  224))) {___v8784156: { 
         outStr =  outStr + "o";
         } } else if (___v8671363 == "ú"  || ___v8671363 ==   "Ú"  || ___v8671363 ==   "ü"  || ___v8671363 ==   "Ü"  || ___v8671363 ==   (QB.func_Chr(  163))  || ___v8671363 ==   (QB.func_Chr(  233))  || ___v8671363 ==   (QB.func_Chr(  129))  || ___v8671363 ==   (QB.func_Chr(  154))) {___v561406: { 
         outStr =  outStr + "u";
         } } else if (___v8671363 == "ñ"  || ___v8671363 ==   "Ñ"  || ___v8671363 ==   (QB.func_Chr(  164))  || ___v8671363 ==   (QB.func_Chr(  165))) {___v1999065: { 
         outStr =  outStr + "n";
         } } else if (___v8671363 == "¿"  || ___v8671363 ==   "¡"  || ___v8671363 ==   "?"  || ___v8671363 ==   "!"  || ___v8671363 ==   (QB.func_Chr(  168))  || ___v8671363 ==   (QB.func_Chr(  173))) {___v9252861: { 
         } } else { ___v7166154: { 
         outStr =  outStr + (QB.func_LCase(  c));
       }  } } 
   } 
   StripAccentsLower =  outStr;
return StripAccentsLower;
}
async function func_ToCp437(s/*STRING*/) {
if (QB.halted()) { return; }; 
var ToCp437 = null;
/* implicit variables: */ 
   var outStr = '';  /* STRING */ var i = 0;  /* LONG */ var b1 = 0;  /* INTEGER */ var b2 = 0;  /* INTEGER */ 
   outStr = "";
   i = Math.round(  1 );
   var ___v4766153 = 0; ___l1277227: while ( i <= (QB.func_Len(  s))) { if (QB.halted()) { return; }___v4766153++;   if (___v4766153 % 100 == 0) { await QB.autoLimit(); }
      b1 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i,    1)))) );
      if ( b1 ==   195 &  i <(QB.func_Len(  s)) ) {
         b2 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i +  1,    1)))) );
         ___v8031864: { var ___v8707944 =  b2; 
            if (___v8707944 ==  161) {___v3487226: { 
            outStr =  outStr + (QB.func_Chr(  160));
            } } else if (___v8707944 ==  169) {___v6214768: { 
            outStr =  outStr + (QB.func_Chr(  130));
            } } else if (___v8707944 ==  173) {___v2626260: { 
            outStr =  outStr + (QB.func_Chr(  161));
            } } else if (___v8707944 ==  179) {___v3984435: { 
            outStr =  outStr + (QB.func_Chr(  162));
            } } else if (___v8707944 ==  186) {___v5006956: { 
            outStr =  outStr + (QB.func_Chr(  163));
            } } else if (___v8707944 ==  188) {___v6023253: { 
            outStr =  outStr + (QB.func_Chr(  129));
            } } else if (___v8707944 ==  177) {___v2597776: { 
            outStr =  outStr + (QB.func_Chr(  164));
            } } else if (___v8707944 ==  129) {___v8378968: { 
            outStr =  outStr + "A";
            } } else if (___v8707944 ==  137) {___v1396109: { 
            outStr =  outStr + (QB.func_Chr(  144));
            } } else if (___v8707944 ==  141) {___v637532: { 
            outStr =  outStr + "I";
            } } else if (___v8707944 ==  147) {___v9909723: { 
            outStr =  outStr + "O";
            } } else if (___v8707944 ==  154) {___v5478771: { 
            outStr =  outStr + "U";
            } } else if (___v8707944 ==  156) {___v5489768: { 
            outStr =  outStr + (QB.func_Chr(  154));
            } } else if (___v8707944 ==  145) {___v4677356: { 
            outStr =  outStr + (QB.func_Chr(  165));
            } } else { ___v1327849: { 
            outStr =  outStr + (QB.func_Mid(  s,    i,    2));
          }  } } 
         i = Math.round(  i +  2 );
      } else if ( b1 ==   194 &  i <(QB.func_Len(  s)) ) {
         b2 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i +  1,    1)))) );
         ___v9429657: { var ___v3111601 =  b2; 
            if (___v3111601 ==  191) {___v4842554: { 
            outStr =  outStr + (QB.func_Chr(  168));
            } } else if (___v3111601 ==  161) {___v7377666: { 
            outStr =  outStr + (QB.func_Chr(  173));
            } } else { ___v7825921: { 
            outStr =  outStr + (QB.func_Mid(  s,    i,    2));
          }  } } 
         i = Math.round(  i +  2 );
      } else {
         ___v6319283: { var ___v9195389 =  b1; 
            if (___v9195389 ==  225) {___v3125702: { 
            outStr =  outStr + (QB.func_Chr(  160));
            } } else if (___v9195389 ==  233) {___v2547145: { 
            outStr =  outStr + (QB.func_Chr(  130));
            } } else if (___v9195389 ==  237) {___v1635720: { 
            outStr =  outStr + (QB.func_Chr(  161));
            } } else if (___v9195389 ==  243) {___v1686279: { 
            outStr =  outStr + (QB.func_Chr(  162));
            } } else if (___v9195389 ==  250) {___v1460751: { 
            outStr =  outStr + (QB.func_Chr(  163));
            } } else if (___v9195389 ==  252) {___v6733892: { 
            outStr =  outStr + (QB.func_Chr(  129));
            } } else if (___v9195389 ==  241) {___v3999795: { 
            outStr =  outStr + (QB.func_Chr(  164));
            } } else if (___v9195389 ==  193) {___v2321104: { 
            outStr =  outStr + "A";
            } } else if (___v9195389 ==  201) {___v8875123: { 
            outStr =  outStr + (QB.func_Chr(  144));
            } } else if (___v9195389 ==  205) {___v9034233: { 
            outStr =  outStr + "I";
            } } else if (___v9195389 ==  211) {___v5968401: { 
            outStr =  outStr + "O";
            } } else if (___v9195389 ==  218) {___v2306401: { 
            outStr =  outStr + "U";
            } } else if (___v9195389 ==  220) {___v3745893: { 
            outStr =  outStr + (QB.func_Chr(  154));
            } } else if (___v9195389 ==  209) {___v2441943: { 
            outStr =  outStr + (QB.func_Chr(  165));
            } } else if (___v9195389 ==  191) {___v4185213: { 
            outStr =  outStr + (QB.func_Chr(  168));
            } } else if (___v9195389 ==  161) {___v4836138: { 
            outStr =  outStr + (QB.func_Chr(  173));
            } } else { ___v7116151: { 
            outStr =  outStr + (QB.func_Chr(  b1));
          }  } } 
         i = Math.round(  i +  1 );
      }
   }
   ToCp437 =  outStr;
return ToCp437;
}
async function func_Cp437ToUtf8(s/*STRING*/) {
if (QB.halted()) { return; }; 
var Cp437ToUtf8 = null;
/* implicit variables: */ 
   var outStr = '';  /* STRING */ var i = 0;  /* LONG */ var c = 0;  /* INTEGER */ 
   outStr = "";
   var ___v9288051 = 0; ___l1952748: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  s))) : ( i >= (QB.func_Len(  s)));  i+=1) { if (QB.halted()) { return; } ___v9288051++;   if (___v9288051 % 100 == 0) { await QB.autoLimit(); }
      c = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i,    1)))) );
      ___v5976256: { var ___v1121866 =  c; 
         if (___v1121866 ==  160) {___v4720581: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  161));
         } } else if (___v1121866 ==  130) {___v5440120: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  169));
         } } else if (___v1121866 ==  161) {___v1798958: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  173));
         } } else if (___v1121866 ==  162) {___v9045077: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  179));
         } } else if (___v1121866 ==  163) {___v2713823: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  186));
         } } else if (___v1121866 ==  129) {___v2361271: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  188));
         } } else if (___v1121866 ==  164) {___v832869: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  177));
         } } else if (___v1121866 ==  144) {___v5051253: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  137));
         } } else if (___v1121866 ==  154) {___v7871563: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  156));
         } } else if (___v1121866 ==  165) {___v9859242: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  145));
         } } else if (___v1121866 ==  168) {___v1925381: { 
         outStr =  outStr + (QB.func_Chr(  194))  + (QB.func_Chr(  191));
         } } else if (___v1121866 ==  173) {___v3514438: { 
         outStr =  outStr + (QB.func_Chr(  194))  + (QB.func_Chr(  161));
         } } else { ___v9759841: { 
         outStr =  outStr + (QB.func_Chr(  c));
       }  } } 
   } 
   Cp437ToUtf8 =  outStr;
return Cp437ToUtf8;
}
async function sub_StopMorseAudio() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
        try {
            if (window._morseTimers) {
                for (var k = 0; k < window._morseTimers.length; k++) {
                    clearTimeout(window._morseTimers[k]);
                }
                window._morseTimers = [];
            }
            if (window._morseAudioCtx) {
                window._morseAudioCtx.close();
                window._morseAudioCtx = null;
            }
        } catch (e) {}
//-------- END JS native code block --------
}
async function sub_PlayMorseTone(ch/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var durMs = 0;  /* INTEGER */ var freqHz = 0;  /* INTEGER */ var endFreqHz = 0;  /* INTEGER */ 
   var waveType = '';  /* STRING */ var peakGain = 0;  /* SINGLE */ 
   if ( soundMuted ==   1) {
      return;
   }
   if ( ch ==  "." ) {
      durMs = Math.round(  70 );
      freqHz = Math.round(  700 );
      endFreqHz = Math.round(  700 );
      waveType = "sine";
      peakGain =  0.25;
   } else if ( ch ==  "-" ) {
      durMs = Math.round(  210 );
      freqHz = Math.round(  700 );
      endFreqHz = Math.round(  700 );
      waveType = "sine";
      peakGain =  0.25;
   } else if ( ch ==  " " ) {
      durMs = Math.round(  200 );
      freqHz = Math.round(  420 );
      endFreqHz = Math.round(  360 );
      waveType = "triangle";
      peakGain =  0.16;
   } else if ( ch ==  "/" ) {
      durMs = Math.round(  200 );
      freqHz = Math.round(  280 );
      endFreqHz = Math.round(  180 );
      waveType = "triangle";
      peakGain =  0.20;
   } else {
      return;
   }
   //-------- BEGIN JS native code block --------
        try {
            if (!window._morseAudioCtx) {
                var AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (AudioCtx) { window._morseAudioCtx = new AudioCtx(); }
            }
            var ctx = window._morseAudioCtx;
            if (ctx) {
                if (ctx.state === "suspended") { ctx.resume(); }
                var osc = ctx.createOscillator();
                var gain = ctx.createGain();
                var now = ctx.currentTime;
                var dur = durMs / 1000.0;
                osc.type = String(waveType);
                osc.frequency.setValueAtTime(freqHz, now);
                if (endFreqHz !== freqHz) {
                    osc.frequency.exponentialRampToValueAtTime(endFreqHz, now + dur);
                }
                gain.gain.setValueAtTime(0.001, now);
                gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.006);
                gain.gain.setValueAtTime(peakGain, now + dur - 0.008);
                gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + dur);
            }
        } catch (e) {}
//-------- END JS native code block --------
}
async function sub_PlayMorseSequence(seq/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var cleanSeq = '';  /* STRING */ 
   if ( soundMuted ==   1) {
      return;
   }
   cleanSeq = (QB.func__Trim(  seq));
   if ((QB.func_Len(  cleanSeq))  ==   0) {
      return;
   }
   //-------- BEGIN JS native code block --------
        try {
            if (!window._morseAudioCtx) {
                var AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (AudioCtx) { window._morseAudioCtx = new AudioCtx(); }
            }
            var ctx = window._morseAudioCtx;
            if (ctx) {
                if (ctx.state === "suspended") { ctx.resume(); }
                var dit = 0.070;
                var t = ctx.currentTime + 0.03;
                var s = String(cleanSeq);
                var i = 0;
                while (i < s.length) {
                    var c = s.charAt(i);
                    if (c === "." || c === "-") {
                        var toneDur = (c === ".") ? dit : (dit * 3);
                        var osc = ctx.createOscillator();
                        var gain = ctx.createGain();
                        osc.type = "sine";
                        osc.frequency.setValueAtTime(700, t);
                        gain.gain.setValueAtTime(0.001, t);
                        gain.gain.exponentialRampToValueAtTime(0.25, t + 0.006);
                        gain.gain.setValueAtTime(0.25, t + toneDur - 0.008);
                        gain.gain.exponentialRampToValueAtTime(0.001, t + toneDur);
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(t);
                        osc.stop(t + toneDur);
                        t += toneDur;
                        // Add standard 1-dit intra-character gap if next symbol is also . or -
                        if (i + 1 < s.length && (s.charAt(i + 1) === "." || s.charAt(i + 1) === "-")) {
                            t += dit;
                        }
                        i++;
                    } else if (c === "/") {
                        // Standard 7-dit word boundary gap
                        t += dit * 7;
                        while (i + 1 < s.length && (s.charAt(i + 1) === " " || s.charAt(i + 1) === "/")) {
                            i++;
                        }
                        i++;
                    } else if (c === " ") {
                        // Count consecutive spaces: 2+ spaces or surrounding "/" = 7-dit word gap; 1 space = 3-dit letter gap
                        var spaceCount = 1;
                        while (i + 1 < s.length && s.charAt(i + 1) === " ") {
                            spaceCount++;
                            i++;
                        }
                        if (i + 1 < s.length && s.charAt(i + 1) === "/") {
                            // Let the "/" branch apply the full 7-dit word gap
                        } else if (spaceCount >= 2) {
                            t += dit * 7;
                        } else {
                            t += dit * 3;
                        }
                        i++;
                    } else {
                        i++;
                    }
                }
            }
        } catch (e) {}
//-------- END JS native code block --------
}
async function sub_PlayBombSound(isSuccess/*INTEGER*/) {
if (QB.halted()) { return; }; isSuccess = Math.round(isSuccess); 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      return;
   }
   //-------- BEGIN JS native code block --------
        try {
            if (!window._morseAudioCtx) {
                var AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (AudioCtx) { window._morseAudioCtx = new AudioCtx(); }
            }
            var ctx = window._morseAudioCtx;
            if (ctx) {
                if (ctx.state === "suspended") { ctx.resume(); }
                var now = ctx.currentTime;
                var osc = ctx.createOscillator();
                var gain = ctx.createGain();
                if (isSuccess === 1) {
                    // Crisp mid-air interception pop + rising confirmation ping
                    osc.type = "triangle";
                    osc.frequency.setValueAtTime(320, now);
                    osc.frequency.exponentialRampToValueAtTime(90, now + 0.14);
                    osc.frequency.setValueAtTime(880, now + 0.15);
                    gain.gain.setValueAtTime(0.30, now);
                    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.14);
                    gain.gain.setValueAtTime(0.22, now + 0.15);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.30);
                } else {
                    // Low heavy ground-impact boom (missed or premature commit)
                    osc.type = "sawtooth";
                    osc.frequency.setValueAtTime(150, now);
                    osc.frequency.exponentialRampToValueAtTime(38, now + 0.42);
                    gain.gain.setValueAtTime(0.35, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.42);
                }
            }
        } catch (e) {}
//-------- END JS native code block --------
}

}