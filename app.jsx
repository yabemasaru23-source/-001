// app.jsx — 時間創造部 main app + tweaks

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "ink",
  "display": "serif",
  "motion": "on",
  "accent": "#d7402c"
}/*EDITMODE-END*/;

function TopNav(){
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, {passive:true});
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`topnav ${scrolled?"scrolled":""}`}>
      <Brand/>
      <div className="nav-links">
        <a href="#philosophy">時間学</a>
        <a href="#axes">時間軸</a>
        <a href="#method">メソッド</a>
        <a href="#seminar">7/7セミナー</a>
        <a href="#company">会社</a>
        <a href="#contact" className="cta">7/7の席を確保 →</a>
      </div>
    </nav>
  );
}

function FloatCTA(){
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener("scroll", onScroll, {passive:true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a href="#contact" className={`float-cta ${show?"show":""}`}>
      ● 7/7セミナー 席を確保 →
    </a>
  );
}

function ImageBand({ src, lat, ja, height }){
  return (
    <div className="image-band" style={height?{height}:null}>
      <img src={src} alt={ja||""} loading="lazy" />
      <div className="image-band-cap">
        <div className="lat">{lat}</div>
        <div className="ja">{ja}</div>
      </div>
    </div>
  );
}

const CLOCK_IMAGES = {
  pocketWatch: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=1800&q=80&auto=format&fit=crop",
  towerClock: "https://images.unsplash.com/photo-1501139083538-0139583c060f?w=1800&q=80&auto=format&fit=crop",
  antiqueClock: "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=1800&q=80&auto=format&fit=crop",
  gears: "https://images.unsplash.com/photo-1518139622582-d7f2bd55fb91?w=1800&q=80&auto=format&fit=crop",
  hourglass: "https://images.unsplash.com/photo-1501139083538-0139583c060f?w=1800&q=80&auto=format&fit=crop",
  sundial: "https://images.unsplash.com/photo-1488229297570-58520851e868?w=1800&q=80&auto=format&fit=crop",
};

function ClockImagePair({ a, b }){
  return (
    <div className="image-pair">
      <div className="frame"><img src={a.src} alt={a.ja} loading="lazy" /><div className="label"><em>{a.lat}</em>{a.ja}</div></div>
      <div className="frame"><img src={b.src} alt={b.ja} loading="lazy" /><div className="label"><em>{b.lat}</em>{b.ja}</div></div>
    </div>
  );
}

function App(){
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // apply tweaks to body data-attrs
  React.useEffect(() => {
    document.body.dataset.palette = t.palette;
    document.body.dataset.display = t.display;
    document.body.dataset.motion = t.motion;
    if(t.accent){ document.documentElement.style.setProperty("--accent", t.accent); }
  }, [t.palette, t.display, t.motion, t.accent]);

  return (
    <>
      <TopNav/>
      <Hero/>
      <Empathy/>
      <ImageBand src={CLOCK_IMAGES.pocketWatch} lat="Tempus fugit." ja="時は、流れる ── ただ過ぎ去るのではなく、刻まれていく" />
      <Pillars/>
      <ClockImagePair
        a={{src: CLOCK_IMAGES.gears, lat:"Mechanism", ja:"時を動かす機構"}}
        b={{src: CLOCK_IMAGES.antiqueClock, lat:"Heritage", ja:"刻まれてきた時間"}} />
      <Axes/>
      <ImageBand src={CLOCK_IMAGES.towerClock} lat="Carpe diem." ja="今この瞬間を、つかむ ── 三つの時間軸の交点に立つ" />
      <Method/>
      <Seminar/>
      <Testimonials/>
      <Instructor/>
      <FAQ/>
      <Blog/>
      <Contact/>
      <Company/>
      <Footer/>
      <FloatCTA/>

      <TweaksPanel title="時間創造部 — Tweaks">
        <TweakSection label="Palette / 配色"/>
        <TweakRadio label="基調" value={t.palette}
          options={[
            {value:"ink", label:"墨朱"},
            {value:"porcelain", label:"白磁"},
            {value:"midnight", label:"群青"},
          ]}
          onChange={(v) => setTweak("palette", v)}/>
        <TweakColor label="差し色" value={t.accent}
          options={["#d7402c","#e8b54a","#2a6fdb","#1f8a5b","#7a5ae0"]}
          onChange={(v) => setTweak("accent", v)}/>

        <TweakSection label="Typography / 書体"/>
        <TweakRadio label="見出し" value={t.display}
          options={[
            {value:"serif", label:"明朝"},
            {value:"sans", label:"ゴシック"},
          ]}
          onChange={(v) => setTweak("display", v)}/>

        <TweakSection label="Motion / 動き"/>
        <TweakRadio label="アニメーション" value={t.motion}
          options={[
            {value:"on", label:"オン"},
            {value:"off", label:"オフ"},
          ]}
          onChange={(v) => setTweak("motion", v)}/>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
