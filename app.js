(() => {
  const byId = (id) => document.getElementById(id);
  const homeTitle = document.title;
  const description = byId('description');
  const request = byId('request');
  const reply = byId('reply');
  const examples = [
    {
      description: description.textContent,
      request: request.textContent,
      reply: reply.textContent,
    },
    {
      description:
        'Choose a language to follow live messages in the current channel. Use /message translate off to leave. (Beta)',
      request: '/message translate on English',
      reply:
        'You joined real-time translation in this channel. Your language is English.',
    },
    {
      description: 'Ask Aero for ideas without leaving Discord.',
      request: '/ask How should we break a tie in the game vote?',
      reply:
        'Run a five-minute poll with just the tied games. If it’s still a draw, play one tonight and save the other for next week.',
    },
  ];

  const controls = document.querySelectorAll('.choices button');
  controls.forEach((button, index) => {
    button.addEventListener('click', () => {
      const example = examples[index];
      description.textContent = example.description;
      request.textContent = example.request;
      reply.textContent = example.reply;
      controls.forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
    });
  });

  const randomIndex = (length) => Math.floor(Math.random() * length);

  function getAnswers({ common }) {
    if (!Array.isArray(common)) return [];
    const text = common
      .filter((item) => typeof item === 'string')
      .map((item) => item.trim())
      .filter((item) => item && !item.includes('{user.'));
    return [...new Set(text)];
  }

  const question = byId('question');
  const answer = byId('answer');
  const submit = question.form.querySelector('button');
  // Offline copy of answers.json → common. HTTP requests use the live file.
  const offlineAnswers = [
    '一定不行',
    '不',
    '兄弟, 我不知道',
    '是的，我的伙計',
    '可以肯定的是',
    '確實如此',
    '毫無疑問',
    '是的 - 肯定的',
    '你可以依靠它',
    '在我看來，是的',
    '最有可能的',
    '是的！',
    '不！',
    '表示同意！',
    '不要指望它',
    '我的回答是不',
    '很可疑',
    '1000% 不可能！',
    '1000% 可能！',
    '{random.randint(0, 100)}% 可能',
    '{random.randint(0, 100)}% 不可能',
    '不要太傷心',
    '幻想是美好的',
    '未來充滿黑暗...',
    '你一定會成功的',
    '好像不太行',
    '為什麼不是 ¯\\_(ツ)_/¯',
    '是',
    '會',
    'Yes',
    'N0',
    '很正欸',
    '你太衰了',
    '不要瞎掰好嗎',
    '你不會是不知道吧',
    '你不會自己思考的嗎',
    '正在幫你搜尋...',
    '正在思考...',
    '似乎你還沉醉於你自己幻想世界中',
    '你不要再發夢了',
    '你的問題太白目我沒有辦法回答',
    '好的，Next',
    '沒有保證',
    '祝你好運',
    '拒絕回答',
    'I say yes',
    'I say no',
    '加油',
    '成功在路上',
    '我要怎樣回答你才不會覺得很尬？',
    '我真的很想回答，但我又怕你很尷尬(*￣rǒ￣)',
    '我怕傷害到你...',
    '無可奉告',
    '答案就在你的後花園',
    '將會有好運',
    '你將會看見',
    '不要天方夜譚',
    '你需要更多資訊',
    '這可沒有保證',
    '請保持客觀',
    '你需要**付**出',
    '不要抗拒就會發生',
    '你會很開心自己這麼做了',
    '你得想想其他辦法了！',
    '有點風度吧！',
    '你不會失望的',
    '你的心根本不在這裡',
    '你值得期待',
    '答案就在遙遠的未來',
    '這點麻煩值得的',
    '換個更清晰的觀點',
    '別浪費時間',
    '這會造成一些混亂',
    '設立更高的目標',
    '是時候向前走了',
    '別要求太高',
    '小心每一步',
    '解答會到來，只是可能不是地球上的語言',
    '發揮你的想像力',
    '有些事自己知道就好了',
    '你根本不在乎',
    '要知道何時該放手',
    '對啦一定是啦',
    '不會!!! 絕對沒可能!!!',
    '當然:D',
    '未嘗不可 ¯\\_(ツ)_/¯',
    'bruh...',
    '停 下 來 ..',
    '想都別想',
    'JUST! Do! It!!!',
    'No u',
    'N O.',
    'Y E S.',
    'E',
    'Yee',
    '*Sear is out of idea*',
    '*Disconnect*',
    '* You felt your sins crawling on your back.',
    '好主意',
    '*React with like',
    '*React with love',
    '*React with laugh',
    '*React with angry',
    '*Whitecow is too handsome to be true*',
    'Quit discord (joke)',
    'Donate to Sear :D',
    '`*_*`',
    'Your internet is dead',
    'You bad bad~',
    'You good good~',
    '* Do you want to have a bad time?',
    '* Chaos Chaos Chaos!',
    '你真的不應該 :)',
    '應該的 :)',
    '答案是一個天文數字...',
    '恐怕，我也不能回答你這個問題',
    '別傷心, 奇蹟與你同在',
    '面對事實吧...',
    '我也不知道 :)',
    '得，今次信你一票。',
    '今晚就試，唔好等到下個週末。',
    '你一講出口，就有人舉手。',
    '先問問語音房裡最安靜的那位。',
    '等大家食完飯再決定。',
    '你已經打好那句話了，按送出吧。',
    '投票結果是兩票贊成，一隻貓棄權。',
    '再開一局？先看看明天的鬧鐘。',
    '你需要的是一杯水和十分鐘。',
    '這次讓隊友先選。',
    '等對方回覆，別急著補第三句。',
    '機會來了，記得解除靜音。',
    '如果你願意先開口，我投贊成。',
    '明早再讀一次，你會有不同的答案。',
    '把最難的部分拆小一點就行。',
    '先試五分鐘，喜歡再繼續。',
    '你漏看了一則置頂訊息。',
    '今日唔好，聽日再算。',
    '給自己一次反悔的機會。',
    '可以，但別把整個伺服器都叫醒。',
    '先儲存進度，再冒險。',
    '答案是可以。誰負責收拾？',
    '這個計劃還差一位願意早起的人。',
    '今晚的主角可能是你。',
    '換個頻道，會有人聽懂。',
    '硬幣拋起來時，你希望哪一面朝上？',
    'Aero 翻了三頁，每一頁都寫著「去吧」。',
    '有人正在輸入……先別急。',
    '這一局值得等齊人。',
    '你的直覺比這本書早了一步。',
    '等一下，這頁被人摺了角。上面寫著「好」。',
  ];
  const drawn = new Set();
  let previous;

  function drawAnswer(answers) {
    let remaining = answers.filter((item) => !drawn.has(item));
    if (!remaining.length) {
      drawn.clear();
      remaining =
        answers.length > 1
          ? answers.filter((item) => item !== previous)
          : answers;
    }
    previous = remaining[randomIndex(remaining.length)];
    drawn.add(previous);
    return previous.replace(/\{random\.randint\(0, 100\)\}/g, () =>
      randomIndex(101),
    );
  }

  async function readAnswers() {
    if (location.protocol === 'file:') return offlineAnswers;

    const response = await fetch('./answers.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Unable to read answers.json');
    return getAnswers(await response.json());
  }

  question.form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    if (!question.value.trim()) {
      answer.textContent = 'Ask a yes-or-no question first.';
      return;
    }

    submit.disabled = true;
    answer.textContent = 'Opening the book…';
    try {
      const answers = await readAnswers();
      if (!answers.length) {
        answer.textContent =
          'Add at least one usable answer to the common array in answers.json.';
        return;
      }

      answer.textContent = drawAnswer(answers);
    } catch {
      answer.textContent =
        'Could not load answers.json. Check the file path and JSON format, then try again.';
    } finally {
      submit.disabled = false;
    }
  });

  byId('roll').addEventListener('click', () => {
    const score = randomIndex(101);
    byId('score').textContent =
      score === 67 ? '67 / 100 · Secret unlocked!' : `${score} / 100`;
  });

  function updatePage() {
    const heading = document.querySelector('article:target h1');
    document.title = heading?.textContent ?? homeTitle;
    if (heading || location.hash === '#home') window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', updatePage);
  updatePage();
})();
