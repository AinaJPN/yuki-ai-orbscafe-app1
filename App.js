import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  StyleSheet,
  Switch,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const START_LANG = 'ja';
const STORAGE_KEY = 'orbscafe:v1';

const I18N = {
  ja: {
    tagline: '学べるイベントのカフェ',
    langSwitchLabel: '言語を切り替える',
    loginTitle: 'ようこそ、OrbsCafeへ',
    loginSub: 'ニックネームを入れるだけで参加できます',
    nickPlaceholder: 'ニックネーム（例：はなこ）',
    start: 'はじめる',
    socialNote: 'Googleなどのログインは準備中です。今はニックネームで使えます。',
    nickEmpty: 'ニックネームを入力してください',
    loading: '読み込み中…',
    hello: 'おはようございます、{name}さん ☀️',
    helloSub: '次の学びの時間を一緒に楽しみましょう',
    nextEvent: '次回のイベント',
    lumaTag: 'Lumaのデータ（デモ）',
    countdownLabel: '開催まで',
    days: '日',
    hours: '時間',
    mins: '分',
    secs: '秒',
    started: 'まもなく開始します！',
    statusTitle: 'あなたの参加登録',
    notYet: 'まだ登録していません',
    register: '参加登録する',
    registered: '✓ 参加登録済み',
    cancel: '登録を取り消す',
    registeredMsg: '参加登録しました！当日お会いしましょう',
    canceledMsg: '参加登録を取り消しました',
    seats: '{n} / {cap} 人が参加予定',
    seatsLeft: '残り {n} 席',
    venue: '会場',
    accessShow: '行き方を見る',
    accessHide: '行き方を閉じる',
    withYou: '一緒に参加する人',
    you: 'あなた',
    others: 'ほか {n} 人',
    joinHint: '参加登録すると、あなたもここに加わります',
    moreEvents: 'その後の予定',
    tabHome: 'ホーム',
    tabNews: 'お知らせ',
    tabSettings: '設定',
    newsTitle: 'お知らせ',
    newsSub: 'ニュースレターの代わりに、ここで最新情報を届けます',
    filterAll: 'すべて',
    announce: '告知',
    report: 'レポート',
    markAllRead: 'すべて既読にする',
    allReadMsg: 'すべて既読にしました',
    unreadN: '未読 {n}件',
    noNews: 'このカテゴリのお知らせはまだありません',
    tapToRead: 'タップして読む',
    adminCompose: '管理者：お知らせを投稿',
    adminNote: 'この端末に保存されるデモです',
    titlePh: 'タイトル',
    bodyPh: '本文（参加者に届けたい内容）',
    post: '投稿する',
    postEmpty: 'タイトルと本文を入れてください',
    posted: '投稿しました（この端末に保存）',
    deletePost: '削除',
    deleted: '投稿を削除しました',
    adminPost: '管理者の投稿',
    settingsTitle: '設定',
    profile: 'プロフィール',
    nickname: 'ニックネーム',
    save: '保存',
    saved: 'ニックネームを保存しました',
    adminMode: '管理者モード',
    adminDesc: 'オンにすると、お知らせタブから投稿できます',
    adminOn: '管理者モードをオンにしました',
    adminOff: '管理者モードをオフにしました',
    language: '言語',
    japanese: '日本語',
    english: 'English',
    resetDemo: 'デモデータをリセット',
    resetDone: 'デモデータをリセットしました',
    logout: 'ログアウト',
    about: 'OrbsCafeについて',
    aboutText:
      'OrbsCafeは、朝のカフェのようにゆったり学べるイベントです。次回の情報、会場、参加状況、仲間、お知らせをこのアプリでまとめて確認できます。',
    version: 'バージョン 0.1（デモ）',
  },
  en: {
    tagline: 'A cafe for learning events',
    langSwitchLabel: 'Switch language',
    loginTitle: 'Welcome to OrbsCafe',
    loginSub: 'Just enter a nickname to join',
    nickPlaceholder: 'Nickname (e.g. Hana)',
    start: 'Get started',
    socialNote: 'Google and other logins are coming soon. For now, use a nickname.',
    nickEmpty: 'Please enter a nickname',
    loading: 'Loading…',
    hello: 'Good morning, {name} ☀️',
    helloSub: "Let's enjoy the next learning time together",
    nextEvent: 'Next event',
    lumaTag: 'Luma data (demo)',
    countdownLabel: 'Starts in',
    days: 'days',
    hours: 'hrs',
    mins: 'min',
    secs: 'sec',
    started: 'Starting soon!',
    statusTitle: 'Your registration',
    notYet: 'You have not registered yet',
    register: 'Register',
    registered: '✓ Registered',
    cancel: 'Cancel registration',
    registeredMsg: "You're registered! See you there",
    canceledMsg: 'Your registration was canceled',
    seats: '{n} / {cap} people going',
    seatsLeft: '{n} seats left',
    venue: 'Venue',
    accessShow: 'How to get there',
    accessHide: 'Hide directions',
    withYou: 'People going with you',
    you: 'You',
    others: '+{n} more',
    joinHint: 'Register and you will join this list',
    moreEvents: 'Coming up later',
    tabHome: 'Home',
    tabNews: 'News',
    tabSettings: 'Settings',
    newsTitle: 'News',
    newsSub: 'Updates arrive here instead of a newsletter',
    filterAll: 'All',
    announce: 'Notice',
    report: 'Report',
    markAllRead: 'Mark all as read',
    allReadMsg: 'All marked as read',
    unreadN: '{n} unread',
    noNews: 'No posts in this category yet',
    tapToRead: 'Tap to read',
    adminCompose: 'Admin: Post an update',
    adminNote: 'Demo: saved on this device only',
    titlePh: 'Title',
    bodyPh: 'Message for participants',
    post: 'Post',
    postEmpty: 'Please add a title and a message',
    posted: 'Posted (saved on this device)',
    deletePost: 'Delete',
    deleted: 'Post deleted',
    adminPost: 'Admin post',
    settingsTitle: 'Settings',
    profile: 'Profile',
    nickname: 'Nickname',
    save: 'Save',
    saved: 'Nickname saved',
    adminMode: 'Admin mode',
    adminDesc: 'Turn on to post from the News tab',
    adminOn: 'Admin mode is on',
    adminOff: 'Admin mode is off',
    language: 'Language',
    japanese: '日本語',
    english: 'English',
    resetDemo: 'Reset demo data',
    resetDone: 'Demo data was reset',
    logout: 'Log out',
    about: 'About OrbsCafe',
    aboutText:
      'OrbsCafe is a relaxed learning event, like a morning at a cafe. Check the next event, venue, who is going and news, all in this app.',
    version: 'Version 0.1 (demo)',
  },
};

const C = {
  bg: '#FAF4EA',
  card: '#FFFFFF',
  cream: '#F3E8D8',
  text: '#3E2F25',
  sub: '#7A6656',
  latte: '#C79A6E',
  brown: '#8C5E3C',
  pink: '#F07AA8',
  pinkSoft: '#FDE6EF',
  purple: '#6F45C0',
  purpleSoft: '#EFE8FB',
  green: '#5F8F5B',
  border: '#EADCC8',
};

const DAY = 86400000;

function nextSaturday(weeksLater) {
  const d = new Date();
  d.setHours(14, 0, 0, 0);
  let add = (6 - d.getDay() + 7) % 7;
  if (add < 3) add += 7;
  d.setDate(d.getDate() + add + weeksLater * 7);
  return d;
}

function buildEvents() {
  return [
    {
      id: 'ev12',
      start: nextSaturday(0),
      hours: 3,
      capacity: 30,
      baseCount: 17,
      title: {
        ja: 'OrbsCafe #12 生成AIでつくる、はじめてのアプリ',
        en: 'OrbsCafe #12: Build Your First App with AI',
      },
      venue: {
        name: { ja: 'Orbs ラウンジ 渋谷', en: 'Orbs Lounge Shibuya' },
        address: { ja: '東京都渋谷区神南1-2-3 2F', en: '2F, 1-2-3 Jinnan, Shibuya, Tokyo' },
        access: {
          ja: 'JR渋谷駅ハチ公口から徒歩7分。1階のパン屋さんの横の階段を上がってください。入口でニックネームを伝えてください。',
          en: '7 min walk from JR Shibuya Station (Hachiko Exit). Take the stairs next to the bakery on the 1st floor. Tell us your nickname at the door.',
        },
      },
    },
    {
      id: 'ev13',
      start: nextSaturday(2),
      hours: 2,
      title: { ja: 'OrbsCafe #13 プロンプト読書会', en: 'OrbsCafe #13: Prompt Book Club' },
      venueShort: { ja: 'Orbs ラウンジ 渋谷', en: 'Orbs Lounge Shibuya' },
    },
    {
      id: 'ev14',
      start: nextSaturday(4),
      hours: 3,
      title: { ja: 'OrbsCafe #14 みんなの作品発表会', en: 'OrbsCafe #14: Show & Tell Day' },
      venueShort: { ja: 'オンライン', en: 'Online' },
    },
  ];
}

const ATTENDEES = [
  { id: 'a1', ja: 'ゆか', en: 'Yuka', emoji: '🌷' },
  { id: 'a2', ja: 'けんた', en: 'Kenta', emoji: '🎸' },
  { id: 'a3', ja: 'みお', en: 'Mio', emoji: '🍓' },
  { id: 'a4', ja: 'たっくん', en: 'Takkun', emoji: '🚲' },
  { id: 'a5', ja: 'さくら', en: 'Sakura', emoji: '🌸' },
  { id: 'a6', ja: 'りょう', en: 'Ryo', emoji: '📚' },
  { id: 'a7', ja: 'あやね', en: 'Ayane', emoji: '🧁' },
  { id: 'a8', ja: 'ひろ', en: 'Hiro', emoji: '🌿' },
];

const NOW_AT_LOAD = Date.now();
const SEED_NEWS = [
  {
    id: 'n1',
    type: 'announce',
    createdAt: NOW_AT_LOAD - 1 * DAY,
    title: { ja: '#12の参加登録がはじまりました', en: 'Registration for #12 is open' },
    body: {
      ja: '次回のテーマは「生成AIでつくる、はじめてのアプリ」。初めての方も大歓迎です。ホーム画面のボタンから参加登録してください。',
      en: 'The next theme is "Build Your First App with AI". Beginners are very welcome. Register with the button on the Home screen.',
    },
  },
  {
    id: 'n2',
    type: 'report',
    createdAt: NOW_AT_LOAD - 4 * DAY,
    title: { ja: '#11 レポート：ノーコードでチャットボット', en: '#11 Report: No-code Chatbots' },
    body: {
      ja: '22人が参加し、全員が自分だけのチャットボットを完成させました。最後の発表では、カフェのメニュー案内ボットが大人気でした。',
      en: '22 people joined and everyone finished their own chatbot. In the final demos, a cafe menu bot was the favorite.',
    },
  },
  {
    id: 'n3',
    type: 'announce',
    createdAt: NOW_AT_LOAD - 7 * DAY,
    title: { ja: '会場が渋谷に変わります', en: 'Our venue is moving to Shibuya' },
    body: {
      ja: '#12から会場が「Orbs ラウンジ 渋谷」になります。行き方はホーム画面の会場カードで確認できます。',
      en: 'From #12, we meet at "Orbs Lounge Shibuya". See directions on the venue card on the Home screen.',
    },
  },
  {
    id: 'n4',
    type: 'report',
    createdAt: NOW_AT_LOAD - 18 * DAY,
    title: { ja: '#10 レポート：みんなの作品発表会', en: '#10 Report: Show & Tell Day' },
    body: {
      ja: '8つの作品が発表されました。家計簿アプリや、植物の水やりリマインダーなど、生活に役立つアイデアがたくさん生まれました。',
      en: '8 projects were shown, including a budget app and a plant watering reminder. Many useful ideas for daily life.',
    },
  },
];
const INITIAL_READ = ['n4'];

const WD = {
  ja: ['日', '月', '火', '水', '木', '金', '土'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};
const MON_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pad = (n) => (n < 10 ? '0' + n : '' + n);
const enTime = (h, m) => `${h % 12 || 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`;

function fmtEventDate(d, hours, lang) {
  const eh = d.getHours() + hours;
  if (lang === 'ja') {
    return `${d.getMonth() + 1}月${d.getDate()}日(${WD.ja[d.getDay()]}) ${d.getHours()}:${pad(d.getMinutes())}〜${eh}:${pad(d.getMinutes())}`;
  }
  return `${WD.en[d.getDay()]}, ${MON_EN[d.getMonth()]} ${d.getDate()} · ${enTime(d.getHours(), d.getMinutes())}–${enTime(eh, d.getMinutes())}`;
}

function fmtShort(ms, lang) {
  const d = new Date(ms);
  return lang === 'ja' ? `${d.getMonth() + 1}/${d.getDate()}` : `${MON_EN[d.getMonth()]} ${d.getDate()}`;
}

function useNow() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Main />
    </SafeAreaProvider>
  );
}

function Main() {
  const [lang, setLang] = useState(START_LANG);
  const [loaded, setLoaded] = useState(false);
  const [nickname, setNickname] = useState('');
  const [registered, setRegistered] = useState({});
  const [readIds, setReadIds] = useState(INITIAL_READ);
  const [userPosts, setUserPosts] = useState([]);
  const [admin, setAdmin] = useState(false);
  const [tab, setTab] = useState('home');
  const [toast, setToast] = useState('');
  const toastAnim = useRef(new Animated.Value(0)).current;
  const toastTimer = useRef(null);
  const events = useMemo(buildEvents, []);
  const now = useNow();

  const t = (key, vars) => {
    let s = (I18N[lang] && I18N[lang][key]) || I18N.ja[key] || key;
    if (vars) Object.keys(vars).forEach((k) => (s = s.replace('{' + k + '}', vars[k])));
    return s;
  };

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const s = JSON.parse(raw);
          if (s.lang === 'ja' || s.lang === 'en') setLang(s.lang);
          if (typeof s.nickname === 'string') setNickname(s.nickname);
          if (s.registered) setRegistered(s.registered);
          if (Array.isArray(s.readIds)) setReadIds(s.readIds);
          if (Array.isArray(s.userPosts)) setUserPosts(s.userPosts);
          if (typeof s.admin === 'boolean') setAdmin(s.admin);
        }
      } catch (e) {}
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ lang, nickname, registered, readIds, userPosts, admin })
      ).catch(() => {});
    } catch (e) {}
  }, [loaded, lang, nickname, registered, readIds, userPosts, admin]);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    Animated.timing(toastAnim, { toValue: 1, duration: 200, useNativeDriver: false }).start();
    toastTimer.current = setTimeout(() => {
      Animated.timing(toastAnim, { toValue: 0, duration: 250, useNativeDriver: false }).start(() =>
        setToast('')
      );
    }, 2200);
  };

  const allNews = useMemo(() => {
    const mine = userPosts.map((p) => ({ ...p, user: true }));
    return [...mine, ...SEED_NEWS].sort((a, b) => b.createdAt - a.createdAt);
  }, [userPosts]);
  const unreadCount = allNews.filter((n) => !readIds.includes(n.id)).length;

  const toggleLang = () => setLang((l) => (l === 'ja' ? 'en' : 'ja'));

  if (!loaded) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator color={C.brown} />
        <Text style={styles.subText}>{t('loading')}</Text>
      </SafeAreaView>
    );
  }

  if (!nickname) {
    return (
      <LoginScreen
        t={t}
        onToggleLang={toggleLang}
        lang={lang}
        onLogin={(name) => {
          setNickname(name);
          setTab('home');
        }}
      />
    );
  }

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Logo size={24} />
        <LangSwitch lang={lang} onPress={toggleLang} t={t} />
      </View>

      <View style={{ flex: 1 }}>
        {tab === 'home' && (
          <HomeScreen
            t={t}
            lang={lang}
            now={now}
            events={events}
            nickname={nickname}
            isRegistered={!!registered[events[0].id]}
            onToggleRegister={() => {
              const id = events[0].id;
              const next = !registered[id];
              setRegistered({ ...registered, [id]: next });
              showToast(next ? t('registeredMsg') : t('canceledMsg'));
            }}
          />
        )}
        {tab === 'news' && (
          <NewsScreen
            t={t}
            lang={lang}
            news={allNews}
            readIds={readIds}
            unreadCount={unreadCount}
            admin={admin}
            onRead={(id) => {
              if (!readIds.includes(id)) setReadIds([...readIds, id]);
            }}
            onReadAll={() => {
              setReadIds(allNews.map((n) => n.id));
              showToast(t('allReadMsg'));
            }}
            onPost={(p) => {
              const id = 'u' + Date.now();
              setUserPosts([{ ...p, id, createdAt: Date.now() }, ...userPosts]);
              setReadIds([...readIds, id]);
              showToast(t('posted'));
            }}
            onDelete={(id) => {
              setUserPosts(userPosts.filter((p) => p.id !== id));
              showToast(t('deleted'));
            }}
            onError={(m) => showToast(m)}
          />
        )}
        {tab === 'settings' && (
          <SettingsScreen
            t={t}
            lang={lang}
            setLang={setLang}
            nickname={nickname}
            admin={admin}
            onSaveNick={(n) => {
              setNickname(n);
              showToast(t('saved'));
            }}
            onAdmin={(v) => {
              setAdmin(v);
              showToast(v ? t('adminOn') : t('adminOff'));
            }}
            onReset={() => {
              setRegistered({});
              setReadIds(INITIAL_READ);
              setUserPosts([]);
              showToast(t('resetDone'));
            }}
            onLogout={() => {
              setNickname('');
              setAdmin(false);
              setTab('home');
            }}
            onError={(m) => showToast(m)}
          />
        )}

        {toast ? (
          <Animated.View
            pointerEvents="none"
            testID="toast"
            style={[
              styles.toast,
              {
                opacity: toastAnim,
                transform: [{ translateY: toastAnim.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }],
              },
            ]}
          >
            <Text style={styles.toastText}>{toast}</Text>
          </Animated.View>
        ) : null}
      </View>

      <TabBar tab={tab} setTab={setTab} t={t} unread={unreadCount} />
    </SafeAreaView>
  );
}

function Logo({ size = 28 }) {
  const ball = size * 0.82;
  return (
    <View style={styles.logoRow} accessible accessibilityLabel="OrbsCafe" testID="logo">
      <View
        style={{
          width: ball,
          height: ball,
          borderRadius: ball / 2,
          backgroundColor: C.pink,
          marginRight: 1,
          marginTop: size * 0.12,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            position: 'absolute',
            top: ball * 0.16,
            left: ball * 0.2,
            width: ball * 0.3,
            height: ball * 0.3,
            borderRadius: ball,
            backgroundColor: 'rgba(255,255,255,0.65)',
          }}
        />
      </View>
      <Text style={{ fontSize: size, fontWeight: '800', color: C.text, letterSpacing: 0.3 }}>
        rbs<Text style={{ color: C.brown }}>Cafe</Text>
      </Text>
    </View>
  );
}

function LangSwitch({ lang, onPress, t }) {
  return (
    <Pressable
      testID="lang-switch"
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={t('langSwitchLabel')}
      style={({ pressed }) => [styles.langSwitch, pressed && { opacity: 0.7 }]}
    >
      <Text style={[styles.langText, lang === 'ja' && styles.langActive]}>日本語</Text>
      <Text style={styles.langSep}> / </Text>
      <Text style={[styles.langText, lang === 'en' && styles.langActive]}>EN</Text>
    </Pressable>
  );
}

function LoginScreen({ t, lang, onToggleLang, onLogin }) {
  const [name, setName] = useState('');
  const [err, setErr] = useState('');
  const submit = () => {
    const n = name.trim();
    if (!n) {
      setErr(t('nickEmpty'));
      return;
    }
    onLogin(n.slice(0, 20));
  };
  return (
    <SafeAreaView style={styles.root}>
      <View style={[styles.header, { justifyContent: 'flex-end' }]}>
        <LangSwitch lang={lang} onPress={onToggleLang} t={t} />
      </View>
      <ScrollView contentContainerStyle={styles.loginWrap} keyboardShouldPersistTaps="handled">
        <Logo size={44} />
        <Text style={styles.tagline}>{t('tagline')} ☀️</Text>
        <View style={[styles.card, { width: '100%', marginTop: 28 }]}>
          <Text style={styles.h2}>{t('loginTitle')}</Text>
          <Text style={[styles.subText, { marginBottom: 14 }]}>{t('loginSub')}</Text>
          <TextInput
            testID="nickname-input"
            value={name}
            onChangeText={(v) => {
              setName(v);
              setErr('');
            }}
            placeholder={t('nickPlaceholder')}
            placeholderTextColor="#A8978A"
            style={styles.input}
            maxLength={20}
            onSubmitEditing={submit}
            accessibilityLabel={t('nickname')}
          />
          {err ? (
            <Text style={styles.errText} testID="login-error">
              {err}
            </Text>
          ) : null}
          <Pressable
            testID="login-button"
            onPress={submit}
            style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.85 }]}
            accessibilityRole="button"
          >
            <Text style={styles.primaryBtnText}>{t('start')}</Text>
          </Pressable>
          <View style={styles.noteRow}>
            <Ionicons name="logo-google" size={16} color={C.sub} />
            <Text style={[styles.smallText, { flex: 1, marginLeft: 8 }]}>{t('socialNote')}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function HomeScreen({ t, lang, now, events, nickname, isRegistered, onToggleRegister }) {
  const ev = events[0];
  const [showAccess, setShowAccess] = useState(false);
  const scale = useRef(new Animated.Value(1)).current;

  const diff = Math.max(0, ev.start.getTime() - now);
  const d = Math.floor(diff / DAY);
  const h = Math.floor((diff % DAY) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  const count = ev.baseCount + (isRegistered ? 1 : 0);
  const shown = ATTENDEES;
  const hidden = ev.baseCount - shown.length;

  const press = () => {
    scale.setValue(0.92);
    Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: false }).start();
    onToggleRegister();
  };

  return (
    <ScrollView contentContainerStyle={styles.scroll} testID="home-screen">
      <Text style={styles.greeting}>{t('hello', { name: nickname })}</Text>
      <Text style={[styles.subText, { marginBottom: 14 }]}>{t('helloSub')}</Text>

      <View style={styles.eventCard} testID="next-event-card">
        <View style={styles.rowBetween}>
          <Text style={styles.sectionLabel}>{t('nextEvent')}</Text>
          <View style={styles.lumaTag}>
            <Ionicons name="link" size={12} color={C.brown} />
            <Text style={styles.lumaText}>{t('lumaTag')}</Text>
          </View>
        </View>
        <Text style={styles.eventTitle}>{ev.title[lang]}</Text>
        <View style={styles.iconRow}>
          <Ionicons name="calendar-outline" size={16} color={C.sub} />
          <Text style={styles.metaText}>{fmtEventDate(ev.start, ev.hours, lang)}</Text>
        </View>

        <Text style={[styles.smallText, { marginTop: 14, marginBottom: 6 }]}>{t('countdownLabel')}</Text>
        {diff > 0 ? (
          <View style={styles.countRow} testID="countdown">
            {[
              [d, t('days')],
              [h, t('hours')],
              [m, t('mins')],
              [s, t('secs')],
            ].map(([v, label], i) => (
              <View key={i} style={styles.countBox}>
                <Text style={styles.countNum}>{pad(v)}</Text>
                <Text style={styles.countLabel}>{label}</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.startedText} testID="countdown">
            {t('started')}
          </Text>
        )}
      </View>

      <View style={styles.card} testID="registration-status">
        <Text style={styles.sectionLabel}>{t('statusTitle')}</Text>
        {!isRegistered && <Text style={[styles.subText, { marginBottom: 10 }]}>{t('notYet')}</Text>}
        <Animated.View style={{ transform: [{ scale }], marginTop: isRegistered ? 8 : 0 }}>
          <Pressable
            testID="register-button"
            onPress={isRegistered ? undefined : press}
            disabled={isRegistered}
            accessibilityRole="button"
            accessibilityState={{ selected: isRegistered }}
            style={({ pressed }) => [
              isRegistered ? styles.registeredBtn : styles.primaryBtn,
              { marginTop: 0 },
              pressed && { opacity: 0.85 },
            ]}
          >
            <Text style={styles.primaryBtnText}>{isRegistered ? t('registered') : t('register')}</Text>
          </Pressable>
        </Animated.View>
        {isRegistered && (
          <Pressable testID="cancel-button" onPress={press} style={styles.linkBtn} accessibilityRole="button">
            <Text style={styles.linkText}>{t('cancel')}</Text>
          </Pressable>
        )}
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${Math.min(100, (count / ev.capacity) * 100)}%` }]} />
        </View>
        <View style={styles.rowBetween}>
          <Text style={styles.smallText} testID="seat-count">
            {t('seats', { n: count, cap: ev.capacity })}
          </Text>
          <Text style={styles.smallText}>{t('seatsLeft', { n: ev.capacity - count })}</Text>
        </View>
      </View>

      <View style={styles.card} testID="venue-card">
        <Text style={styles.sectionLabel}>{t('venue')}</Text>
        <View style={styles.iconRow}>
          <Ionicons name="location" size={18} color={C.pink} />
          <Text style={styles.venueName}>{ev.venue.name[lang]}</Text>
        </View>
        <Text style={[styles.subText, { marginLeft: 26 }]}>{ev.venue.address[lang]}</Text>
        <Pressable
          testID="access-toggle"
          onPress={() => setShowAccess(!showAccess)}
          style={styles.outlineBtn}
          accessibilityRole="button"
        >
          <Ionicons name={showAccess ? 'chevron-up' : 'walk-outline'} size={18} color={C.brown} />
          <Text style={styles.outlineBtnText}>{showAccess ? t('accessHide') : t('accessShow')}</Text>
        </Pressable>
        {showAccess && (
          <View style={styles.accessBox} testID="access-memo">
            <Text style={styles.bodyText}>{ev.venue.access[lang]}</Text>
          </View>
        )}
      </View>

      <View style={styles.card} testID="attendees-card">
        <View style={styles.rowBetween}>
          <Text style={styles.sectionLabel}>{t('withYou')}</Text>
          <Text style={styles.smallText}>{count}</Text>
        </View>
        <View style={styles.tagWrap}>
          {isRegistered && (
            <View style={[styles.nameTag, styles.nameTagMe]} testID="attendee-me">
              <Text style={styles.tagEmoji}>☕</Text>
              <Text style={[styles.tagText, { color: C.purple }]}>
                {nickname}（{t('you')}）
              </Text>
            </View>
          )}
          {shown.map((a) => (
            <View key={a.id} style={styles.nameTag}>
              <Text style={styles.tagEmoji}>{a.emoji}</Text>
              <Text style={styles.tagText}>{a[lang]}</Text>
            </View>
          ))}
          {hidden > 0 && (
            <View style={[styles.nameTag, { backgroundColor: C.cream }]}>
              <Text style={styles.tagText}>{t('others', { n: hidden })}</Text>
            </View>
          )}
        </View>
        {!isRegistered && <Text style={[styles.smallText, { marginTop: 10 }]}>{t('joinHint')}</Text>}
      </View>

      <Text style={[styles.sectionLabel, { marginTop: 6, marginLeft: 4 }]}>{t('moreEvents')}</Text>
      {events.slice(1).map((e) => (
        <View key={e.id} style={styles.upcoming} testID={`upcoming-${e.id}`}>
          <View style={styles.upDate}>
            <Text style={styles.upMonth}>{lang === 'ja' ? `${e.start.getMonth() + 1}月` : MON_EN[e.start.getMonth()]}</Text>
            <Text style={styles.upDay}>{e.start.getDate()}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.upTitle}>{e.title[lang]}</Text>
            <Text style={styles.smallText}>
              {fmtEventDate(e.start, e.hours, lang)} · {e.venueShort[lang]}
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

function NewsScreen({ t, lang, news, readIds, unreadCount, admin, onRead, onReadAll, onPost, onDelete, onError }) {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const [type, setType] = useState('announce');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const list = news.filter((n) => filter === 'all' || n.type === filter);
  const textOf = (n, f) => (n.user ? n[f] : n[f][lang]);

  const submit = () => {
    if (!title.trim() || !body.trim()) {
      onError(t('postEmpty'));
      return;
    }
    onPost({ type, title: title.trim(), body: body.trim() });
    setTitle('');
    setBody('');
  };

  return (
    <ScrollView contentContainerStyle={styles.scroll} testID="news-screen" keyboardShouldPersistTaps="handled">
      <Text style={styles.h1}>{t('newsTitle')}</Text>
      <Text style={[styles.subText, { marginBottom: 12 }]}>{t('newsSub')}</Text>

      {admin && (
        <View style={[styles.card, { borderColor: C.pink, borderWidth: 1.5 }]} testID="admin-compose">
          <View style={styles.iconRow}>
            <Ionicons name="megaphone-outline" size={18} color={C.pink} />
            <Text style={[styles.sectionLabel, { marginBottom: 0, marginLeft: 6 }]}>{t('adminCompose')}</Text>
          </View>
          <Text style={[styles.smallText, { marginBottom: 10 }]}>{t('adminNote')}</Text>
          <View style={styles.segRow}>
            {['announce', 'report'].map((k) => (
              <Pressable
                key={k}
                testID={`compose-type-${k}`}
                onPress={() => setType(k)}
                style={[styles.chip, type === k && styles.chipActive]}
              >
                <Text style={[styles.chipText, type === k && styles.chipTextActive]}>{t(k)}</Text>
              </Pressable>
            ))}
          </View>
          <TextInput
            testID="post-title-input"
            value={title}
            onChangeText={setTitle}
            placeholder={t('titlePh')}
            placeholderTextColor="#A8978A"
            style={styles.input}
            accessibilityLabel={t('titlePh')}
          />
          <TextInput
            testID="post-body-input"
            value={body}
            onChangeText={setBody}
            placeholder={t('bodyPh')}
            placeholderTextColor="#A8978A"
            style={[styles.input, { minHeight: 90, textAlignVertical: 'top', marginTop: 8 }]}
            multiline
            accessibilityLabel={t('bodyPh')}
          />
          <Pressable testID="post-button" onPress={submit} style={({ pressed }) => [styles.pinkBtn, pressed && { opacity: 0.85 }]}>
            <Ionicons name="send" size={16} color="#fff" />
            <Text style={[styles.primaryBtnText, { marginLeft: 8 }]}>{t('post')}</Text>
          </Pressable>
        </View>
      )}

      <View style={styles.segRow}>
        {['all', 'announce', 'report'].map((k) => (
          <Pressable
            key={k}
            testID={`filter-${k}`}
            onPress={() => setFilter(k)}
            style={[styles.chip, filter === k && styles.chipActive]}
          >
            <Text style={[styles.chipText, filter === k && styles.chipTextActive]}>
              {k === 'all' ? t('filterAll') : t(k)}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={[styles.rowBetween, { marginBottom: 8 }]}>
        <Text style={styles.smallText} testID="unread-count">
          {t('unreadN', { n: unreadCount })}
        </Text>
        <Pressable testID="mark-all-read" onPress={onReadAll} style={styles.linkBtnSmall} disabled={unreadCount === 0}>
          <Text style={[styles.linkText, unreadCount === 0 && { color: '#B9A999' }]}>{t('markAllRead')}</Text>
        </Pressable>
      </View>

      {list.length === 0 && (
        <View style={styles.card}>
          <Text style={styles.subText}>{t('noNews')}</Text>
        </View>
      )}

      {list.map((n) => {
        const unread = !readIds.includes(n.id);
        const isOpen = open === n.id;
        return (
          <Pressable
            key={n.id}
            testID={`news-item-${n.id}`}
            onPress={() => {
              setOpen(isOpen ? null : n.id);
              onRead(n.id);
            }}
            style={({ pressed }) => [styles.newsItem, pressed && { opacity: 0.9 }]}
          >
            <View style={styles.rowBetween}>
              <View style={styles.iconRow}>
                <View style={[styles.typeBadge, n.type === 'report' && { backgroundColor: '#E5EFE2' }]}>
                  <Text style={[styles.typeText, n.type === 'report' && { color: C.green }]}>{t(n.type)}</Text>
                </View>
                {n.user && <Text style={[styles.smallText, { marginLeft: 6 }]}>{t('adminPost')}</Text>}
              </View>
              <View style={styles.iconRow}>
                <Text style={styles.smallText}>{fmtShort(n.createdAt, lang)}</Text>
                {unread && <Text style={styles.unreadDot}> ●</Text>}
              </View>
            </View>
            <Text style={[styles.newsTitle, unread && { fontWeight: '800' }]}>{textOf(n, 'title')}</Text>
            {isOpen ? (
              <Text style={[styles.bodyText, { marginTop: 6 }]}>{textOf(n, 'body')}</Text>
            ) : (
              <Text style={styles.smallText}>{t('tapToRead')}</Text>
            )}
            {isOpen && n.user && admin && (
              <Pressable testID={`delete-${n.id}`} onPress={() => onDelete(n.id)} style={styles.deleteBtn}>
                <Ionicons name="trash-outline" size={16} color="#B0413E" />
                <Text style={styles.deleteText}>{t('deletePost')}</Text>
              </Pressable>
            )}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function SettingsScreen({ t, lang, setLang, nickname, admin, onSaveNick, onAdmin, onReset, onLogout, onError }) {
  const [nick, setNick] = useState(nickname);
  return (
    <ScrollView contentContainerStyle={styles.scroll} testID="settings-screen" keyboardShouldPersistTaps="handled">
      <Text style={styles.h1}>{t('settingsTitle')}</Text>

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>{t('profile')}</Text>
        <View style={[styles.iconRow, { marginBottom: 12 }]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{nickname.slice(0, 1).toUpperCase()}</Text>
          </View>
          <Text style={styles.venueName}>{nickname}</Text>
        </View>
        <Text style={[styles.smallText, { marginBottom: 6 }]}>{t('nickname')}</Text>
        <View style={styles.iconRow}>
          <TextInput
            testID="settings-nickname-input"
            value={nick}
            onChangeText={setNick}
            style={[styles.input, { flex: 1 }]}
            maxLength={20}
            placeholder={t('nickPlaceholder')}
            placeholderTextColor="#A8978A"
            accessibilityLabel={t('nickname')}
          />
          <Pressable
            testID="save-nickname"
            onPress={() => (nick.trim() ? onSaveNick(nick.trim()) : onError(t('nickEmpty')))}
            style={styles.saveBtn}
          >
            <Text style={styles.primaryBtnText}>{t('save')}</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1, paddingRight: 10 }}>
            <Text style={styles.venueName}>{t('adminMode')}</Text>
            <Text style={styles.smallText}>{t('adminDesc')}</Text>
          </View>
          <Switch
            testID="admin-switch"
            value={admin}
            onValueChange={onAdmin}
            trackColor={{ false: '#D9CBB8', true: C.pink }}
            thumbColor="#fff"
            accessibilityLabel={t('adminMode')}
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>{t('language')}</Text>
        <View style={styles.segRow}>
          {[
            ['ja', t('japanese')],
            ['en', t('english')],
          ].map(([k, label]) => (
            <Pressable
              key={k}
              testID={`settings-lang-${k}`}
              onPress={() => setLang(k)}
              style={[styles.chip, { flex: 1, alignItems: 'center' }, lang === k && styles.chipActive]}
            >
              <Text style={[styles.chipText, lang === k && styles.chipTextActive]}>{label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>{t('about')}</Text>
        <Logo size={22} />
        <Text style={[styles.bodyText, { marginTop: 8 }]}>{t('aboutText')}</Text>
        <Text style={[styles.smallText, { marginTop: 8 }]}>{t('version')}</Text>
      </View>

      <Pressable testID="reset-demo" onPress={onReset} style={styles.outlineBtn}>
        <Ionicons name="refresh" size={18} color={C.brown} />
        <Text style={styles.outlineBtnText}>{t('resetDemo')}</Text>
      </Pressable>
      <Pressable testID="logout-button" onPress={onLogout} style={[styles.outlineBtn, { marginTop: 10 }]}>
        <Ionicons name="log-out-outline" size={18} color="#B0413E" />
        <Text style={[styles.outlineBtnText, { color: '#B0413E' }]}>{t('logout')}</Text>
      </Pressable>
    </ScrollView>
  );
}

function TabBar({ tab, setTab, t, unread }) {
  const tabs = [
    ['home', 'home', t('tabHome')],
    ['news', 'notifications', t('tabNews')],
    ['settings', 'settings', t('tabSettings')],
  ];
  return (
    <SafeAreaView edges={['bottom']} style={styles.tabBarWrap}>
      <View style={styles.tabBar}>
        {tabs.map(([key, icon, label]) => {
          const active = tab === key;
          return (
            <Pressable
              key={key}
              testID={`tab-${key}`}
              onPress={() => setTab(key)}
              style={styles.tabItem}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={label}
            >
              <View>
                <Ionicons name={active ? icon : icon + '-outline'} size={24} color={active ? C.brown : '#A8978A'} />
                {key === 'news' && unread > 0 && (
                  <View style={styles.badge} testID="news-badge">
                    <Text style={styles.badgeText}>{unread}</Text>
                  </View>
                )}
              </View>
              <Text style={[styles.tabLabel, active && { color: C.brown, fontWeight: '700' }]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const shadow = {
  shadowColor: '#7A5A3A',
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 3 },
  elevation: 2,
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  center: { flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  langSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    borderRadius: 22,
    paddingHorizontal: 14,
    minHeight: 44,
    borderWidth: 1,
    borderColor: C.border,
  },
  langText: { fontSize: 13, color: '#A8978A' },
  langActive: { color: C.text, fontWeight: '800' },
  langSep: { color: '#C9B8A6', fontSize: 13 },
  loginWrap: { padding: 24, alignItems: 'center', paddingTop: 40 },
  tagline: { color: C.sub, marginTop: 10, fontSize: 15 },
  scroll: { padding: 18, paddingBottom: 40 },
  greeting: { fontSize: 22, fontWeight: '800', color: C.text },
  h1: { fontSize: 26, fontWeight: '800', color: C.text, marginBottom: 2 },
  h2: { fontSize: 20, fontWeight: '800', color: C.text, marginBottom: 4 },
  subText: { color: C.sub, fontSize: 14, lineHeight: 20 },
  smallText: { color: C.sub, fontSize: 12.5, lineHeight: 18 },
  bodyText: { color: C.text, fontSize: 14.5, lineHeight: 22 },
  errText: { color: '#B0413E', marginTop: 6, fontSize: 13 },
  card: {
    backgroundColor: C.card,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    ...shadow,
  },
  eventCard: {
    backgroundColor: '#FFF9F1',
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: C.border,
    ...shadow,
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  iconRow: { flexDirection: 'row', alignItems: 'center' },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: C.brown, marginBottom: 8, letterSpacing: 0.4 },
  lumaTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.cream,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 8,
  },
  lumaText: { fontSize: 11, color: C.brown, marginLeft: 4 },
  eventTitle: { fontSize: 19, fontWeight: '800', color: C.text, lineHeight: 26, marginBottom: 8 },
  metaText: { color: C.sub, fontSize: 14, marginLeft: 6 },
  countRow: { flexDirection: 'row', justifyContent: 'space-between' },
  countBox: {
    flex: 1,
    backgroundColor: C.card,
    marginHorizontal: 3,
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
  },
  countNum: { fontSize: 24, fontWeight: '800', color: C.brown, fontVariant: ['tabular-nums'] },
  countLabel: { fontSize: 11, color: C.sub, marginTop: 2 },
  startedText: { fontSize: 18, fontWeight: '800', color: C.pink },
  input: {
    backgroundColor: '#FFFCF7',
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: C.text,
    minHeight: 46,
  },
  primaryBtn: {
    backgroundColor: C.brown,
    borderRadius: 16,
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    flexDirection: 'row',
  },
  registeredBtn: {
    backgroundColor: C.purple,
    borderRadius: 16,
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  pinkBtn: {
    backgroundColor: '#D9578A',
    borderRadius: 16,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    flexDirection: 'row',
  },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  saveBtn: {
    backgroundColor: C.brown,
    borderRadius: 14,
    minHeight: 46,
    paddingHorizontal: 16,
    justifyContent: 'center',
    marginLeft: 8,
  },
  linkBtn: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  linkBtnSmall: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 4 },
  linkText: { color: C.purple, fontSize: 14, fontWeight: '600', textDecorationLine: 'underline' },
  noteRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  progressBg: { height: 8, backgroundColor: C.cream, borderRadius: 4, marginTop: 12, marginBottom: 6, overflow: 'hidden' },
  progressFill: { height: 8, backgroundColor: C.latte, borderRadius: 4 },
  venueName: { fontSize: 16, fontWeight: '700', color: C.text, marginLeft: 8 },
  outlineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: C.border,
    borderRadius: 14,
    minHeight: 46,
    marginTop: 12,
    backgroundColor: C.card,
  },
  outlineBtnText: { color: C.brown, fontWeight: '700', marginLeft: 6, fontSize: 14.5 },
  accessBox: { backgroundColor: C.cream, borderRadius: 14, padding: 12, marginTop: 10 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 2 },
  nameTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.pinkSoft,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginRight: 8,
    marginBottom: 8,
  },
  nameTagMe: { backgroundColor: C.purpleSoft, borderWidth: 1.5, borderColor: C.purple },
  tagEmoji: { fontSize: 14, marginRight: 5 },
  tagText: { fontSize: 14, color: C.text, fontWeight: '600' },
  upcoming: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    borderRadius: 18,
    padding: 12,
    marginBottom: 10,
    ...shadow,
  },
  upDate: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: C.cream,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  upMonth: { fontSize: 11, color: C.brown, fontWeight: '700' },
  upDay: { fontSize: 20, color: C.text, fontWeight: '800' },
  upTitle: { fontSize: 14.5, fontWeight: '700', color: C.text, marginBottom: 2 },
  segRow: { flexDirection: 'row', marginBottom: 12 },
  chip: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    justifyContent: 'center',
    marginRight: 8,
  },
  chipActive: { backgroundColor: C.brown, borderColor: C.brown },
  chipText: { color: C.sub, fontWeight: '600', fontSize: 14 },
  chipTextActive: { color: '#fff' },
  newsItem: { backgroundColor: C.card, borderRadius: 18, padding: 14, marginBottom: 10, minHeight: 44, ...shadow },
  typeBadge: { backgroundColor: C.pinkSoft, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  typeText: { fontSize: 11.5, color: '#C24F7E', fontWeight: '700' },
  unreadDot: { color: C.pink, fontSize: 14 },
  newsTitle: { fontSize: 16, fontWeight: '600', color: C.text, marginTop: 8, marginBottom: 2, lineHeight: 22 },
  deleteBtn: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', minHeight: 44, marginTop: 4 },
  deleteText: { color: '#B0413E', marginLeft: 4, fontWeight: '600' },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: C.pink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: '800' },
  toast: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 14,
    backgroundColor: C.text,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  toastText: { color: '#fff', fontSize: 14, fontWeight: '600', textAlign: 'center' },
  tabBarWrap: { backgroundColor: C.card, borderTopWidth: 1, borderTopColor: C.border },
  tabBar: { flexDirection: 'row', height: 62 },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  tabLabel: { fontSize: 11.5, color: '#A8978A', marginTop: 2 },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    backgroundColor: C.pink,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '800' },
});
