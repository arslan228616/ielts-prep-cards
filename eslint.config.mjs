import globals from 'globals';
export default [
  {files:['dist/*.js'],languageOptions:{ecmaVersion:2022,sourceType:'script',globals:{...globals.browser,CARDS:'readonly',PrepCore:'readonly',PrepServices:'readonly',PREP_DATA:'readonly',state:'writable',STORAGE_KEY:'readonly',els:'readonly',currentView:'readonly',currentCard:'readonly',revealed:'readonly',escapeHtml:'readonly',recordStudyDay:'readonly',saveState:'readonly',ensureToday:'readonly',cardProgress:'readonly',buildQueue:'readonly',setView:'readonly',showToast:'readonly',module:'readonly'}},rules:{'no-undef':'error','no-unreachable':'error','no-dupe-keys':'error','no-constant-condition':'error','valid-typeof':'error','no-unexpected-multiline':'error'}},
  {files:['tests/*.cjs','scripts/*.cjs'],languageOptions:{ecmaVersion:2022,sourceType:'commonjs',globals:globals.node},rules:{'no-undef':'error','no-unreachable':'error','no-dupe-keys':'error'}}
];
