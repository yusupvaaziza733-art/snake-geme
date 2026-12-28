import { useEffect, useRef, useState } from 'react'
import {
  Bell, Bookmark, ChevronLeft, ChevronRight, Compass, Heart, Home, ImagePlus,
  Menu, MessageCircle, Moon, MoreHorizontal, Plus, Radio, Search, Send, Settings, Share2,
  Smile, Sun, Trash2, User, Video, X
} from 'lucide-react'

const avatars = [
  'https://i.pravatar.cc/160?img=12', 'https://i.pravatar.cc/160?img=32',
  'https://i.pravatar.cc/160?img=47', 'https://i.pravatar.cc/160?img=5',
  'https://i.pravatar.cc/160?img=68', 'https://i.pravatar.cc/160?img=44'
]

const seedPosts = [
  { id: 1, user: 'dior_amir', avatar: avatars[0], location: 'Toshkent, Uzbekistan', time: '12 daqiqa',
    media: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85',
    caption: 'Shahar yorug‘liklari bilan kechqurun', likes: 1248, liked: false, saved: false,
    comments: [{ user: 'malika', text: 'Ajoyib kadr!', time: '8 daqiqa' }, { user: 'sardor', text: 'Layklarim bor', time: '5 daqiqa' }] },
  { id: 2, user: 'malika.photo', avatar: avatars[2], location: 'Farg‘ona vodiysi', time: '1 soat',
    media: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
    caption: 'Tabiat bilan shunchaki bir kun', likes: 892, liked: true, saved: false,
    comments: [{ user: 'dior_amir', text: 'Zo‘r manzara', time: '42 daqiqa' }] }
]

const seedChats = [
  { id: 1, name: 'Malika', avatar: avatars[2], online: true, unread: 2, messages: [{ from: 'them', text: 'Bugun uchrashamizmi?', time: '09:41' }, { from: 'me', text: 'Albatta, keling!', time: '09:43' }] },
  { id: 2, name: 'Sardor', avatar: avatars[3], online: false, unread: 0, messages: [{ from: 'them', text: 'Videoni ko‘rdingmi?', time: 'Kecha' }] },
  { id: 3, name: 'Aziza', avatar: avatars[4], online: true, unread: 0, messages: [{ from: 'me', text: 'Rahmat!', time: 'Dushanba' }] }
]

const seedStories = [
  { id: 0, name: 'Sizning', avatar: avatars[5], mine: true, media: null },
  { id: 1, name: 'Malika', avatar: avatars[2], media: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85' },
  { id: 2, name: 'Sardor', avatar: avatars[3], media: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=700&q=85' },
  { id: 3, name: 'Aziza', avatar: avatars[4], media: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=700&q=85' },
  { id: 4, name: 'Dior', avatar: avatars[0], media: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=85' }
]

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export default function App() {
  const [tab, setTab] = useState('home')
  const [posts, setPosts] = useState(() => load('ig-posts', seedPosts))
  const [profileAvatar, setProfileAvatar] = useState(() => load('ig-avatar', avatars[5]))
  const [nickname, setNickname] = useState(() => load('ig-nickname', 'siz'))
  const [chats, setChats] = useState(() => load('ig-chats', seedChats))
  const [stories, setStories] = useState(() => load('ig-stories', seedStories))
  const [createOpen, setCreateOpen] = useState(false)
  const [storyCreateOpen, setStoryCreateOpen] = useState(false)
  const [storyViewer, setStoryViewer] = useState(null)
  const [commentPost, setCommentPost] = useState(null)
  const [sharePost, setSharePost] = useState(null)
  const [toast, setToast] = useState('')
  const [search, setSearch] = useState('')
  const [notifications, setNotifications] = useState(() => load('ig-notifications', []))
  const [theme, setTheme] = useState(() => load('ig-theme', 'light'))
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => localStorage.setItem('ig-posts', JSON.stringify(posts)), [posts])
  useEffect(() => localStorage.setItem('ig-chats', JSON.stringify(chats)), [chats])
  useEffect(() => localStorage.setItem('ig-stories', JSON.stringify(stories)), [stories])
  useEffect(() => localStorage.setItem('ig-avatar', JSON.stringify(profileAvatar)), [profileAvatar])
  useEffect(() => localStorage.setItem('ig-nickname', JSON.stringify(nickname)), [nickname])
  useEffect(() => localStorage.setItem('ig-notifications', JSON.stringify(notifications)), [notifications])
  useEffect(() => localStorage.setItem('ig-theme', JSON.stringify(theme)), [theme])
  useEffect(() => { if (toast) { const id = setTimeout(() => setToast(''), 2600); return () => clearTimeout(id) } }, [toast])

  const notify = (text) => setToast(text)
  const toggleLike = (id) => {
    const target = posts.find(post => post.id === id)
    setPosts(items => items.map(p => p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p))
    if (target?.user === 'siz' && !target.liked) {
      setNotifications(items => [{ id: Date.now(), user: 'Malika', avatar: avatars[2], text: 'postingizga layk bosdi', post: target, time: 'Hozir', read: false }, ...items])
    }
  }
  const toggleSave = (id) => setPosts(items => items.map(p => p.id === id ? { ...p, saved: !p.saved } : p))
  const deletePost = (id) => {
    if (!window.confirm('Bu postni o‘chirmoqchimisiz?')) return
    setPosts(items => items.filter(post => post.id !== id))
    setCommentPost(current => current?.id === id ? null : current)
    notify('Post o‘chirildi')
  }

  return (
    <div className={`app-shell theme-${theme}`}>
      <aside className="sidebar">
        <button className="brand" onClick={() => setTab('home')}>Instagaram</button>
        <nav>
          <NavItem icon={<Home />} label="Bosh sahifa" active={tab === 'home'} onClick={() => setTab('home')} />
          <NavItem icon={<Search />} label="Izlash" active={tab === 'search'} onClick={() => setTab('search')} />
          <NavItem icon={<Compass />} label="Kezish" active={tab === 'explore'} onClick={() => setTab('explore')} />
          <NavItem icon={<Send />} label="Xabarlar" active={tab === 'messages'} onClick={() => setTab('messages')} badge={3} />
          <NavItem icon={<Heart />} label="Bildirishnomalar" active={tab === 'notifications'} badge={notifications.filter(item => !item.read).length || null} onClick={() => { setNotifications(items => items.map(item => ({ ...item, read: true }))); setTab('notifications') }} />
          <NavItem icon={<Radio />} label="Jonli efir" active={tab === 'live'} onClick={() => setTab('live')} />
          <NavItem icon={<Plus />} label="Yaratish" onClick={() => setCreateOpen(true)} />
          <NavItem icon={<User />} label="Profil" active={tab === 'profile'} onClick={() => setTab('profile')} />
        </nav>
        <NavItem icon={<Menu />} label="Ko‘proq" onClick={() => setSettingsOpen(true)} />
      </aside>

      <main className={`main-content ${tab === 'messages' ? 'messages-layout' : ''}`}>
        {tab === 'home' && <Feed posts={posts} stories={stories} profileAvatar={profileAvatar} onStory={setStoryViewer} onOpenStoryCreate={() => setStoryCreateOpen(true)} onLike={toggleLike} onSave={toggleSave} onDelete={deletePost} onComment={setCommentPost} onShare={setSharePost} />}
        {tab === 'messages' && <Messages chats={chats} setChats={setChats} search={search} setSearch={setSearch} />}
        {tab === 'search' && <SearchView posts={posts} />}
        {tab === 'explore' && <Explore posts={posts} />}
        {tab === 'live' && <LiveView />}
        {tab === 'notifications' && <Notifications items={notifications} onOpenPost={(post) => { setTab('home'); setCommentPost(post) }} />}
        {tab === 'profile' && <Profile posts={posts} profileAvatar={profileAvatar} nickname={nickname} onNicknameChange={(nextName) => { setNickname(nextName); setPosts(items => items.map(post => post.user === 'siz' ? { ...post, user: nextName } : post)); }} onAvatarChange={setProfileAvatar} onDelete={deletePost} onComment={setCommentPost} />}
      </main>

      <nav className="mobile-nav">
        <button className={tab === 'home' ? 'active' : ''} onClick={() => setTab('home')}><Home /></button>
        <button className={tab === 'search' ? 'active' : ''} onClick={() => setTab('search')}><Search /></button>
        <button onClick={() => setCreateOpen(true)}><Plus /></button>
        <button className={tab === 'live' ? 'active' : ''} onClick={() => setTab('live')}><Radio /></button>
        <button className={tab === 'messages' ? 'active' : ''} onClick={() => setTab('messages')}><MessageCircle /></button>
        <button className={tab === 'notifications' ? 'active' : ''} onClick={() => { setNotifications(items => items.map(item => ({ ...item, read: true }))); setTab('notifications') }}><Heart /></button>
        <button onClick={() => setSettingsOpen(true)}><Settings /></button>
        <button className={tab === 'profile' ? 'active' : ''} onClick={() => setTab('profile')}><User /></button>
      </nav>

      {settingsOpen && <ThemeModal theme={theme} onThemeChange={setTheme} onClose={() => setSettingsOpen(false)} />}
      {createOpen && <CreateModal nickname={nickname} profileAvatar={profileAvatar} onClose={() => setCreateOpen(false)} onPublish={(post) => { setPosts(p => [post, ...p]); setCreateOpen(false); setTab('home'); notify('Post nashr qilindi') }} />}
      {storyCreateOpen && <StoryCreateModal profileAvatar={profileAvatar} onClose={() => setStoryCreateOpen(false)} onPublish={(story) => { setStories(items => [items[0], story, ...items.slice(1)]); setStoryCreateOpen(false); setTab('home'); notify('Story nashr qilindi') }} />}
      {storyViewer && <StoryViewer stories={stories} startIndex={Math.max(0, stories.findIndex(s => s.id === storyViewer.id))} onClose={() => setStoryViewer(null)} />}
      {commentPost && <CommentDrawer post={commentPost} onClose={() => setCommentPost(null)} onAdd={(text) => {
        setPosts(items => items.map(p => p.id === commentPost.id ? { ...p, comments: [...p.comments, { user: 'siz', text, time: 'hozir' }] } : p))
        setCommentPost(p => ({ ...p, comments: [...p.comments, { user: 'siz', text, time: 'hozir' }] }))
      }} />}
      {sharePost && <ShareModal post={sharePost} chats={chats} onClose={() => setSharePost(null)} onSend={(chatId) => {
        setChats(items => items.map(c => c.id === chatId ? { ...c, messages: [...c.messages, { from: 'me', text: 'Post ulashildi', post: sharePost, time: 'Hozir' }] } : c))
        setSharePost(null); notify('Post chatga yuborildi')
      }} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

function Notifications({ items, onOpenPost }) {
  return <div className="notifications-page"><h2>Bildirishnomalar</h2>{items.length ? <div className="notification-list">{items.map(item => <button className="notification-row" key={item.id} onClick={() => item.post && onOpenPost(item.post)}><img src={item.avatar} alt="" /><div><p><strong>{item.user}</strong> {item.text}</p><small>{item.time}</small></div>{item.post?.media && (item.post.mediaKind === 'video' ? <video src={item.post.media} muted /> : <img src={item.post.media} alt="" />)}</button>)}</div> : <Empty text="Hali bildirishnomalar yo‘q" />}</div>
}

function ThemeModal({ theme, onThemeChange, onClose }) {
  return <div className="overlay" onMouseDown={onClose}><section className="modal theme-settings-modal" onMouseDown={event => event.stopPropagation()}>
    <header><strong>Orqa fon mavzusi</strong><button className="icon-btn" onClick={onClose}><X /></button></header>
    <div className="theme-options"><button className={`theme-option ${theme === 'light' ? 'active' : ''}`} onClick={() => onThemeChange('light')}><Sun /><strong>Oq</strong></button><button className={`theme-option ${theme === 'dark' ? 'active' : ''}`} onClick={() => onThemeChange('dark')}><Moon /><strong>Qora</strong></button></div>
  </section></div>
}

function NavItem({ icon, label, active, onClick, badge }) {
  return <button className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}><span className="nav-icon">{icon}{badge && <b>{badge}</b>}</span><span>{label}</span></button>
}

function Feed({ posts, stories, profileAvatar, onStory, onOpenStoryCreate, onLike, onSave, onDelete, onComment, onShare }) {
  return <div className="feed-column">
    <section className="stories-bar">
      {stories.map(story => <button className="story" key={story.id} onClick={() => story.mine ? onOpenStoryCreate() : onStory(story)}>
        <span className={`story-ring ${story.mine ? 'mine' : ''}`}><img src={story.mine ? profileAvatar : story.avatar} alt="" />{story.mine && <Plus />}</span>
        <small>{story.name}</small>
      </button>)}
    </section>
    {posts.length ? posts.map(post => <PostCard key={post.id} post={post} onLike={onLike} onSave={onSave} onDelete={onDelete} onComment={onComment} onShare={onShare} />) : <Empty text="Hali postlar yo‘q" />}
  </div>
}

function PostCard({ post, onLike, onSave, onDelete, onComment, onShare }) {
  const [heart, setHeart] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const likeOnDouble = () => { if (!post.liked) onLike(post.id); setHeart(true); setTimeout(() => setHeart(false), 650) }
  return <article className="post-card">
    <header className="post-header">
      <img src={post.avatar} alt="" /><div><strong>{post.user}</strong><small>{post.location}</small></div><div className="post-menu-wrap"><button className="icon-btn" onClick={() => setMenuOpen(open => !open)} aria-label="Post menyusi"><MoreHorizontal /></button>{menuOpen && post.user === 'siz' && <div className="post-menu"><button onClick={() => { setMenuOpen(false); onDelete(post.id) }}><Trash2 /> Postni o‘chirish</button></div>}</div>
    </header>
    <div className="post-media" onDoubleClick={likeOnDouble}>{post.mediaKind === 'video' ? <video src={post.media} controls playsInline /> : <img src={post.media} alt={post.caption} />}{heart && <Heart className="heart-burst" fill="white" />}</div>
    <div className="post-actions">
      <button className={`icon-btn ${post.liked ? 'liked' : ''}`} onClick={() => onLike(post.id)}><Heart fill={post.liked ? 'currentColor' : 'none'} /></button>
      <button className="icon-btn" onClick={() => onComment(post)}><MessageCircle /></button>
      <button className="icon-btn" onClick={() => onShare(post)}><Send /></button>
      <button className={`icon-btn save-btn ${post.saved ? 'saved' : ''}`} onClick={() => onSave(post.id)}><Bookmark fill={post.saved ? 'currentColor' : 'none'} /></button>
    </div>
    <div className="post-copy"><strong>{post.likes.toLocaleString()} ta yoqtirish</strong><p><strong>{post.user}</strong> {post.caption}</p>
      {post.comments.length > 0 && <button className="muted" onClick={() => onComment(post)}>Barcha {post.comments.length} izohni ko‘rish</button>}<small>{post.time} oldin</small>
    </div>
  </article>
}

function StoryCreateModal({ profileAvatar, onClose, onPublish }) {
  const fileInput = useRef(null)
  const [preview, setPreview] = useState('')
  const [kind, setKind] = useState('image')
  const [overlayText, setOverlayText] = useState('')

  const chooseStory = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const nextKind = file.type.startsWith('video') ? 'video' : 'image'
    setKind(nextKind)
    const reader = new FileReader()
    reader.onload = () => setPreview(reader.result)
    reader.readAsDataURL(file)
  }
  const publish = () => {
    if (!preview) return
    onPublish({
      id: Date.now(), name: 'Siz', avatar: profileAvatar, media: preview,
      kind, overlayText: overlayText.trim(), expiresAt: Date.now() + 24 * 60 * 60 * 1000
    })
  }

  return <div className="overlay" onMouseDown={onClose}><section className="modal story-create-modal" onMouseDown={event => event.stopPropagation()}>
    <header><button className="icon-btn" onClick={onClose}><X /></button><strong>Yangi story</strong><button className="text-btn" onClick={publish}>Qo‘yish</button></header>
    <div className="story-create-body"><div className="story-create-preview">
      {preview ? (kind === 'video' ? <video src={preview} autoPlay muted loop playsInline /> : <img src={preview} alt="Story preview" />) : <div className="story-placeholder"><ImagePlus /><span>Rasm yoki video tanlang</span></div>}
      {overlayText && <div className="story-overlay-text">{overlayText}</div>}
    </div><aside><input ref={fileInput} type="file" accept="image/*,video/*" hidden onChange={chooseStory} /><button className="upload-btn" onClick={() => fileInput.current?.click()}><ImagePlus /> Media tanlash</button><input className="story-text-input" value={overlayText} onChange={event => setOverlayText(event.target.value)} maxLength={80} placeholder="Story ustidagi matn" /><small>24 soat davomida ko‘rinadi</small></aside></div>
  </section></div>
}

function Messages({ chats, setChats, search, setSearch }) {
  const [activeId, setActiveId] = useState(chats[0]?.id)
  const [draft, setDraft] = useState('')
  const [chatEmojiOpen, setChatEmojiOpen] = useState(false)
  const [typing, setTyping] = useState(false)
  const mediaInput = useRef(null)
  const replyTimers = useRef([])
  const chatEmojis = ['😀', '😂', '😍', '🥰', '😊', '😎', '🔥', '👏', '❤️', '👍', '🎉', '✨']
  const active = chats.find(c => c.id === activeId) || chats[0]
  const replyTo = (text = '') => {
    setTyping(true)
    const normalized = text.toLowerCase()
    let reply = 'Tushundim, davom eting 😉'
    if (/salom|assalom|hello|hey/.test(normalized)) reply = 'Assalomu alaykum! 👋'
    else if (/qalesiz|qandaysiz|qalay/.test(normalized)) reply = 'Yaxshi, o‘zingiz-chi?'
    else if (/rahmat|rakhmat/.test(normalized)) reply = 'Arzimaydi! 😊'
    else if (/ha|xo‘p|mayli/.test(normalized)) reply = 'Yaxshi, kelishdik!'
    else if (text.includes('?')) reply = 'Ha, albatta! Biroz keyinroq batafsil yozaman.'
    else if (/emoji/.test(normalized)) reply = 'Emoji juda zo‘r! 😍'

    const timer = setTimeout(() => {
      setChats(items => items.map(chat => chat.id === active.id ? { ...chat, unread: 0, messages: [...chat.messages, { from: 'them', text: reply, time: 'Hozir' }] } : chat))
      setTyping(false)
    }, 700 + Math.random() * 600)
    replyTimers.current.push(timer)
  }
  const send = () => { if (!draft.trim()) return; const text = draft.trim(); setChats(items => items.map(c => c.id === active.id ? { ...c, unread: 0, messages: [...c.messages, { from: 'me', text, time: 'Hozir' }] } : c)); setDraft(''); setChatEmojiOpen(false); replyTo(text) }
  useEffect(() => () => replyTimers.current.forEach(clearTimeout), [])
  const sendMedia = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const kind = file.type.startsWith('video/') ? 'video' : 'image'
    if (kind === 'image' && !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      setChats(items => items.map(chat => chat.id === active.id ? { ...chat, unread: 0, messages: [...chat.messages, { from: 'me', media: reader.result, mediaKind: kind, text: draft.trim(), time: 'Hozir' }] } : chat))
      replyTo(kind === 'video' ? 'video' : 'rasm')
    }
    reader.readAsDataURL(file)
    setDraft('')
    event.target.value = ''
  }
  const filtered = chats.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
  return <><aside className="chat-list">
    <div className="chat-title"><strong>Xabarlar</strong><button className="icon-btn"><Settings /></button></div>
    <label className="search-box"><Search /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Qidirish" /></label>
    <div>{filtered.map(chat => <button className={`chat-row ${chat.id === activeId ? 'active' : ''}`} key={chat.id} onClick={() => setActiveId(chat.id)}>
      <span className="avatar-wrap"><img src={chat.avatar} alt="" />{chat.online && <i />}</span><span><strong>{chat.name}</strong><small>{chat.messages.at(-1)?.text}</small></span>{chat.unread > 0 && <b className="unread">{chat.unread}</b>}
    </button>)}</div>
  </aside><section className="chat-thread">
    {active ? <><header><img src={active.avatar} alt="" /><div><strong>{active.name}</strong><small>{active.online ? 'Faol' : 'Faol emas'}</small></div></header><div className="thread-body">
      {active.messages.map((m, i) => <div className={`bubble ${m.from}`} key={i}>{m.post ? <SharedPost post={m.post} /> : m.media ? <div className="chat-media-message">{m.mediaKind === 'video' ? <video src={m.media} controls playsInline /> : <img src={m.media} alt="Yuborilgan rasm" />}{m.text && <span>{m.text}</span>}</div> : m.text}<small>{m.time}</small></div>)}
      {typing && <div className="typing-bubble">{active.name} yozmoqda<span>•••</span></div>}
    </div><div className="composer"><input ref={mediaInput} type="file" accept="image/*,video/*" hidden onChange={sendMedia} /><button className="icon-btn" onClick={() => mediaInput.current?.click()} aria-label="Rasm yoki video yuborish"><ImagePlus /></button><div className="chat-emoji-control"><button className="icon-btn" onClick={() => setChatEmojiOpen(open => !open)} aria-label="Emoji tanlash"><Smile /></button>{chatEmojiOpen && <div className="chat-emoji-picker">{chatEmojis.map(emoji => <button key={emoji} type="button" onClick={() => { setDraft(current => `${current}${emoji}`); setChatEmojiOpen(false) }}>{emoji}</button>)}</div>}</div><input value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Xabar yozing..." /><button className="icon-btn" onClick={send}><Send /></button></div></> : <Empty text="Suhbat tanlang" />}
  </section></>
}

function SharedPost({ post }) { return <div className="shared-post"><img src={post.media} alt="" /><strong>{post.user}</strong></div> }

function CreateModal({ nickname, profileAvatar, onClose, onPublish }) {
  const [type, setType] = useState('photo'); const [caption, setCaption] = useState(''); const [location, setLocation] = useState('')
  const [preview, setPreview] = useState('')
  const [mediaKind, setMediaKind] = useState('image')
  const fileInput = useRef(null)
  const chooseMedia = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const kind = file.type.startsWith('video') ? 'video' : 'image'
    setMediaKind(kind)
    setType(kind === 'video' ? 'video' : 'photo')
    const reader = new FileReader()
    reader.onload = () => setPreview(reader.result)
    reader.readAsDataURL(file)
  }
  const publish = () => { if (!preview) return; onPublish({ id: Date.now(), user: nickname, avatar: profileAvatar, location: location || 'Joy qo‘shilmagan', time: 'hozir', media: preview, mediaKind, caption: caption || 'Yangi post', likes: 0, liked: false, saved: false, comments: [] }) }
  return <div className="overlay" onMouseDown={onClose}><section className="modal create-modal" onMouseDown={e => e.stopPropagation()}>
    <header><button className="icon-btn" onClick={onClose}><X /></button><strong>Yangi post</strong><button className="text-btn" onClick={publish}>Nashr</button></header>
    <div className="create-grid"><div className="create-preview">{preview ? (mediaKind === 'video' ? <video src={preview} controls muted /> : <img src={preview} alt="Tanlangan media" />) : <><ImagePlus /><span>Rasm yoki video tanlang</span></>}</div>
      <div className="create-fields"><div className="segment"><button className={type === 'photo' ? 'active' : ''} onClick={() => setType('photo')}>Rasm</button><button className={type === 'video' ? 'active' : ''} onClick={() => setType('video')}>Video</button></div>
        <textarea value={caption} onChange={e => setCaption(e.target.value)} placeholder="Izoh yozing..." /><input value={location} onChange={e => setLocation(e.target.value)} placeholder="Joylashuv" /><input ref={fileInput} type="file" accept="image/*,video/*" hidden onChange={chooseMedia} /><button className="upload-btn" onClick={() => fileInput.current?.click()}>{mediaKind === 'video' ? <Video /> : <ImagePlus />} Media tanlash</button></div>
    </div>
  </section></div>
}

function CommentDrawer({ post, onClose, onAdd }) {
  const [text, setText] = useState('')
  const [emojiOpen, setEmojiOpen] = useState(false)
  const emojis = ['😀', '😂', '😍', '🥰', '😊', '😎', '🔥', '👏', '❤️', '👍', '🎉', '✨']
  const submit = () => { if (text.trim()) { onAdd(text.trim()); setText(''); setEmojiOpen(false) } }
  const addEmoji = (emoji) => {
    setText(current => `${current}${emoji}`)
    setEmojiOpen(false)
  }
  return <div className="overlay" onMouseDown={onClose}><section className="comment-drawer" onMouseDown={e => e.stopPropagation()}>
    <header><strong>Izohlar</strong><button className="icon-btn" onClick={onClose}><X /></button></header>
    <div className="comments">{post.comments.map((c, i) => <div className="comment" key={i}><span className="comment-avatar">{c.user[0].toUpperCase()}</span><p><strong>{c.user}</strong> {c.text}<small>{c.time}</small></p></div>)}</div>
    <div className="comment-form"><div className="emoji-control"><button className="icon-btn" type="button" onClick={() => setEmojiOpen(open => !open)} aria-label="Emoji tanlash"><Smile /></button>{emojiOpen && <div className="emoji-picker">{emojis.map(emoji => <button type="button" key={emoji} onClick={() => addEmoji(emoji)}>{emoji}</button>)}</div>}</div><input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && submit()} placeholder="Izoh qo‘shing..." /><button onClick={submit}>Yuborish</button></div>
  </section></div>
}

function ShareModal({ post, chats, onClose, onSend }) {
  const [query, setQuery] = useState('')
  return <div className="overlay" onMouseDown={onClose}><section className="modal share-modal" onMouseDown={e => e.stopPropagation()}>
    <header><strong>Ulashish</strong><button className="icon-btn" onClick={onClose}><X /></button></header>
    <label className="search-box"><Search /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Qidirish" /></label>
    <div className="share-users">{chats.filter(c => c.name.toLowerCase().includes(query.toLowerCase())).map(chat => <button key={chat.id} onClick={() => onSend(chat.id)}><img src={chat.avatar} alt="" /><span><strong>{chat.name}</strong><small>{chat.online ? 'Faol' : 'Suhchat'}</small></span><b>Yuborish</b></button>)}</div>
    <button className="copy-link" onClick={() => navigator.clipboard?.writeText(location.href)}><Share2 /> Havoladan nusxa olish</button>
  </section></div>
}

function StoryViewer({ stories, startIndex, onClose }) {
  const [index, setIndex] = useState(startIndex)
  const story = stories[index]
  const next = () => index < stories.length - 1 ? setIndex(index + 1) : onClose()
  const prev = () => index > 0 ? setIndex(index - 1) : onClose()
  if (!story?.media) return null
  return <div className="story-viewer"><div className="story-progress">{stories.filter(s => s.media).map(s => <i key={s.id} className={s.id === story.id ? 'current' : s.id < story.id ? 'seen' : ''} />)}</div>
    <button className="story-close" onClick={onClose}><X /></button><div className="story-person"><img src={story.avatar} alt="" /><strong>{story.name}</strong></div>
    <button className="story-nav left" onClick={prev}><ChevronLeft /></button><div className="story-media-wrap">{story.kind === 'video' ? <video className="story-media" src={story.media} controls autoPlay playsInline muted /> : <img className="story-media" src={story.media} alt="" />}{story.overlayText && <div className="story-viewer-text">{story.overlayText}</div>}</div><button className="story-nav right" onClick={next}><ChevronRight /></button>
  </div>
}

function SearchView({ posts }) { const [q, setQ] = useState(''); const filtered = posts.filter(p => p.caption.toLowerCase().includes(q.toLowerCase())); return <div className="grid-page"><label className="search-box large"><Search /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Qidirish" /></label><div className="explore-grid">{filtered.map(p => <img src={p.media} alt="" key={p.id} />)}</div></div> }
function Explore({ posts }) { return <div className="grid-page"><h2>Topilmalar</h2><div className="explore-grid">{[...posts, ...posts].map((p, i) => <img src={p.media} alt="" key={i} />)}</div></div> }
function LiveView() {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [broadcasting, setBroadcasting] = useState(false)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [comments, setComments] = useState([
    { name: 'Malika', text: 'Salom! Jonli efirni kutyapmiz' },
    { name: 'Sardor', text: 'Ovoz yaxshi eshitilmoqda' }
  ])
  const [comment, setComment] = useState('')

  useEffect(() => () => streamRef.current?.getTracks().forEach(track => track.stop()), [])

  const startLive = async () => {
    setError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      streamRef.current = stream
      if (videoRef.current) videoRef.current.srcObject = stream
      setBroadcasting(true)
    } catch {
      setError('Kamera yoki mikrofon uchun ruxsat berilmadi')
    }
  }
  const stopLive = () => {
    streamRef.current?.getTracks().forEach(track => track.stop())
    streamRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
    setBroadcasting(false)
  }
  const sendComment = () => {
    if (!comment.trim()) return
    setComments(items => [...items, { name: 'siz', text: comment.trim() }])
    setComment('')
  }

  return <div className="live-page"><section className="live-stage">
    <div className="live-top"><span className={broadcasting ? 'live-badge on' : 'live-badge'}>{broadcasting ? 'LIVE' : 'TAYYOR'}</span>{broadcasting && <span>1 284 tomoshabin</span>}</div>
    {broadcasting ? <video ref={videoRef} autoPlay muted playsInline /> : <div className="live-placeholder"><Radio /><strong>Jonli efirga tayyor misol</strong><small>Bu kamerangizdan real preview ko‘rsatadi</small></div>}
  </section><aside className="live-panel">
    <h2>Jonli efir</h2>
    {!broadcasting ? <><input value={title} onChange={e => setTitle(e.target.value)} placeholder="Efir sarlavhasi" /><button className="go-live" onClick={startLive}><Radio /> Efirdan boshlash</button>{error && <p className="live-error">{error}</p>}</> : <>
      <div className="live-info"><strong>{title || 'Mening jonli efirim'}</strong><span>543 yoqtirish</span></div>
      <div className="live-comments">{comments.map((item, index) => <p key={index}><strong>{item.name}</strong> {item.text}</p>)}</div>
      <div className="live-comment-form"><input value={comment} onChange={e => setComment(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendComment()} placeholder="Izoh yozing..." /><button onClick={sendComment}><Send /></button></div>
      <button className="end-live" onClick={stopLive}>Efirdan chiqish</button>
    </>}
  </aside></div>
}

function Profile({ posts, profileAvatar, nickname, onNicknameChange, onAvatarChange, onDelete, onComment }) {
  const [profileTab, setProfileTab] = useState('posts')
  const [nicknameEditing, setNicknameEditing] = useState(false)
  const [nicknameDraft, setNicknameDraft] = useState(nickname)
  const saved = posts.filter(p => p.saved)
  const ownPosts = posts.filter(p => p.user === 'siz' || p.user === nickname)
  const visiblePosts = profileTab === 'posts' ? ownPosts : saved
  const avatarInput = useRef(null)
  const saveNickname = () => {
    const nextName = nicknameDraft.trim()
    if (!nextName) return
    onNicknameChange(nextName)
    setNicknameEditing(false)
  }
  const changeAvatar = (event) => {
    const file = event.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => onAvatarChange(reader.result)
    reader.readAsDataURL(file)
  }
  return <div className="profile-page"><header><button className="profile-avatar-button" onClick={() => avatarInput.current?.click()} aria-label="Profil rasmini almashtirish"><img src={profileAvatar} alt="Profil rasmi" /><span>Rasmni almashtirish</span></button><input ref={avatarInput} type="file" accept="image/*" hidden onChange={changeAvatar} /><div>{nicknameEditing ? <div className="nickname-edit"><input value={nicknameDraft} onChange={event => setNicknameDraft(event.target.value)} onKeyDown={event => event.key === 'Enter' && saveNickname()} maxLength={30} autoFocus /><button onClick={saveNickname}>Saqlash</button><button onClick={() => { setNicknameDraft(nickname); setNicknameEditing(false) }}>Bekor</button></div> : <div className="nickname-heading"><h2>{nickname}</h2><button onClick={() => setNicknameEditing(true)}>Tahrirlash</button></div>}<div className="profile-stats"><span><strong>{ownPosts.length}</strong> post</span><span><strong>1.8K</strong> kuzatuvchilar</span><span><strong>342</strong> kuzatuv</span></div><strong>Sizning profilingiz</strong></div></header><div className="profile-tabs"><button className={profileTab === 'posts' ? 'active' : ''} onClick={() => setProfileTab('posts')}><ImagePlus /><span>Postlar</span></button><button className={profileTab === 'saved' ? 'active' : ''} onClick={() => setProfileTab('saved')}><Bookmark /><span>Saqlanganlar</span></button></div>{visiblePosts.length ? <div className="explore-grid">{visiblePosts.map(p => <div className="profile-media-wrap" key={p.id}>{p.mediaKind === 'video' ? <button className="profile-media-item" onClick={() => onComment(p)} aria-label="Videoni ko'rish"><video src={p.media} muted playsInline /><span><Video /></span></button> : <button className="profile-media-item" onClick={() => onComment(p)} aria-label="Rasmni ko'rish"><img src={p.media} alt={p.caption} /></button>} {profileTab === 'posts' && <button className="profile-delete-btn" onClick={() => onDelete(p.id)} aria-label="Postni o'chirish"><Trash2 />O‘chirish</button>}</div>)}</div> : <Empty text={profileTab === 'posts' ? 'Hali post yuklamagansiz' : 'Saqlangan postlar yo‘q'} />}</div>
}
function Empty({ text }) { return <div className="empty-state">{text}</div> }
