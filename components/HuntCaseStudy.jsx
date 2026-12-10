'use client';
import React from 'react';
import { DCLogic, DcLink, dcGet, dcStr, dcList } from './dc-runtime';
import DC_Main from './dc/Main';
import DC_Consultation from './dc/Consultation';
import DC_Footer from './dc/Footer';

class Component extends DCLogic {
  renderVals() {
    const logos = {"React Native": "react", "Firebase": "firebase", "Node.js": "nodejs", "Figma": "figma"};
    const withLogos = (names) => names.map((name) => ({ name, logo: logos[name] ? '/logos/' + logos[name] + '.svg' : '' }));
    return {
      meta: [
        { k: 'Client', v: '[Client name]' },
        { k: 'Industry', v: 'Local discovery & UGC' },
        { k: 'Services', v: 'UI/UX · Mobile app · Backend' },
        { k: 'Platform', v: 'Android (iOS coming)' },
        { k: 'Timeline', v: '3 weeks' }
      ],
      story: [
        { n: '01', label: 'Background', title: 'Great local spots were hard to find.',
          text: 'Many of the best cafés, food spots and hidden places in Sri Lanka only grow by word of mouth. People did not have a fun way to find them. At the same time, small businesses wanted real photos from real customers, but had no simple way to get them.',
          points: ['Good local spots stayed hidden', 'No fun reason to try new places', 'Businesses lacked real customer photos', 'Ads and content cost too much'],
          icon: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M12 7v5l3 2', bulletPath: 'M5 12h14' },
        { n: '02', label: 'Objective', title: 'Turn exploring into a game that helps local business.',
          text: 'The goal was a simple app where exploring feels like a game. People find spots on a map, take a photo challenge, and earn points they can spend at local places. It had to launch fast, on Android first.',
          points: ['Explore spots on a live map', 'Photo challenges that earn points', 'Real perks from partner businesses', 'Live on Google Play in 3 weeks'],
          icon: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18Z M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8Z', bulletPath: 'M12 5l7 7-7 7 M5 12h14' },
        { n: '03', label: 'Solution', title: 'Explore, capture, earn.',
          text: 'We built Hunt around three simple steps. Explore: a map shows nearby spots and how many points each is worth. Capture: users take the photo challenge, and the visit is verified. Earn: points unlock perks, and staff redeem them by scanning a QR code.',
          points: ['Explore map with nearby spots', 'Photo challenges with verified visits', 'Perks, QR redeem and monthly leaderboard', 'Business dashboard with all customer photos'],
          icon: 'M9 18h6 M10 22h4 M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z', bulletPath: 'M5 13l4 4L19 7' }
      ].map((x, i) => ({
        ...x,
        iconBg: i === 2 ? '#C2323F' : '#FFFFFF',
        iconInk: i === 2 ? '#FFFFFF' : '#C2323F',
        iconShadow: i === 2 ? 'inset 0 1px 0 rgba(255,255,255,0.3), 0 10px 20px -10px rgba(194,50,63,0.7)' : '0 1px 2px rgba(20,22,26,0.08), 0 6px 14px -8px rgba(20,22,26,0.2)',
        bulletBg: i === 2 ? '#C2323F' : '#FBECEE',
        bulletInk: i === 2 ? '#FFFFFF' : '#C2323F'
      })),
      shots: [
        { span: 8, caption: 'Business dashboard · customer photos', bg: '#F6F0E4', img: '/assets/hunt-dash.png' },
        { span: 4, caption: 'Explore map', bg: '#F6F0E4', img: '/assets/hunt-seat.png' },
        { span: 3, caption: 'Photo challenge', bg: '#F6F0E4', img: '/assets/hunt-ticket.png' },
        { span: 5, caption: 'QR scan & redeem', bg: '#F6F0E4', img: '/assets/hunt-scan.png' },
        { span: 4, caption: 'Experiences', bg: '#F6F0E4', img: '/assets/hunt-exp.png' }
      ],
      results: [
        { value: '[00K+]', label: 'Downloads on Google Play' },
        { value: '[00K+]', label: 'Photos shared for local businesses' },
        { value: '[00+]', label: 'Partner businesses on Hunt' }
      ],
      stack: withLogos(['React Native', 'Firebase', 'Node.js', 'Figma'])
    };
  }
}

Component.prototype.template = function (S) {
  return (
    <>
      <div style={{"width": "100%", "display": "flex", "flexDirection": "column", "background": "#FFFFFF", "fontFamily": "'Plus Jakarta Sans', system-ui, sans-serif", "color": "#14161A"}} className="dc-hunt-casestudy">
      <div style={{"position": "sticky", "top": "0", "zIndex": "50"}}>
        <DC_Main active={"Portfolio"} />
      </div>
      <section style={{"height": "1176px", "boxSizing": "border-box", "padding": "16px 24px 24px", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
        <div style={{"height": "600px", "flexShrink": "0", "boxSizing": "border-box", "padding": "44px 48px", "display": "grid", "gridTemplateColumns": "repeat(12, minmax(0, 1fr))", "gap": "40px", "borderRadius": "28px", "background": "#F7F8FA", "border": "1px solid #ECEEF1", "boxShadow": "inset 0 1px 0 #FFFFFF, 0 1px 2px rgba(20,22,26,0.04), 0 16px 36px -18px rgba(20,22,26,0.2)"}}>
          <div style={{"gridColumn": "span 7", "display": "flex", "flexDirection": "column", "justifyContent": "space-between"}}>
            <div style={{"display": "flex", "flexDirection": "column", "alignItems": "flex-start", "gap": "18px"}}>
              <nav aria-label={"Breadcrumb"} style={{"display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "13px", "fontWeight": "600", "color": "#545A66"}}>
                <DcLink href={"/"} style={{"textDecoration": "none"}}>{"Home"}</DcLink>
                <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#A0A5AF"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M9 6l6 6-6 6"} /></svg>
                <DcLink href={"/portfolio"} style={{"textDecoration": "none"}}>{"Portfolio"}</DcLink>
                <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#A0A5AF"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M9 6l6 6-6 6"} /></svg>
                <span style={{"color": "#14161A"}}>{"Hunt"}</span>
              </nav>
              <div style={{"display": "flex", "gap": "8px"}}>
                <span style={{"padding": "6px 12px", "borderRadius": "999px", "background": "#14161A", "color": "#FFFFFF", "fontSize": "12px", "fontWeight": "700"}}>{"Case study"}</span>
                <span style={{"padding": "6px 12px", "borderRadius": "999px", "background": "#FFFFFF", "border": "1px solid #ECEEF1", "color": "#545A66", "fontSize": "12px", "fontWeight": "700"}}>{"Local discovery · UGC · Mobile app"}</span>
              </div>
              <h1 style={{"margin": "0", "fontSize": "52px", "lineHeight": "1.05", "fontWeight": "800", "letterSpacing": "-0.04em"}}>
                {"A city exploration app, "}
                <span style={{"color": "#C2323F"}}>{"launched in 3 weeks."}</span>
              </h1>
              <p style={{"margin": "0", "maxWidth": "600px", "fontSize": "17px", "lineHeight": "1.6", "color": "#545A66", "fontWeight": "500"}}>
                {"How we helped build Hunt: an app where people explore local spots, take photo challenges and earn rewards, while local businesses get real photos from real customers."}
              </p>
            </div>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"}}>
              <div style={{"display": "flex", "gap": "10px"}}>
                <DcLink href={"#view-app"} style={{"display": "flex", "alignItems": "center", "gap": "10px", "height": "50px", "padding": "0 20px 0 14px", "borderRadius": "14px", "background": "#14161A", "color": "#FFFFFF", "fontSize": "15px", "fontWeight": "700", "textDecoration": "none", "boxShadow": "inset 0 1px 0 rgba(255,255,255,0.15), 0 10px 22px -12px rgba(20,22,26,0.6)"}}>
                  <span>{"View the app"}</span>
                  <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#FFFFFF"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M7 17L17 7M8 7h9v9"} /></svg>
                </DcLink>
                <DcLink href={"#visit-site"} style={{"display": "flex", "alignItems": "center", "gap": "10px", "height": "50px", "padding": "0 20px 0 14px", "borderRadius": "14px", "background": "#FFFFFF", "border": "1px solid #ECEEF1", "boxShadow": "0 1px 2px rgba(20,22,26,0.06), 0 8px 18px -10px rgba(20,22,26,0.2)", "color": "#14161A", "fontSize": "15px", "fontWeight": "700", "textDecoration": "none"}}>
                  <span>{"Visit website"}</span>
                  <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#C2323F"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M7 17L17 7M8 7h9v9"} /></svg>
                </DcLink>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "padding": "10px 10px 10px 22px", "borderRadius": "20px", "background": "#FFFFFF", "border": "1px solid #ECEEF1", "boxShadow": "0 1px 2px rgba(20,22,26,0.06), 0 12px 26px -16px rgba(20,22,26,0.25)"}}>
                <div style={{"display": "flex", "flexDirection": "column", "gap": "2px"}}>
                  <span style={{"fontSize": "16px", "fontWeight": "800"}}>{"Have a problem to solve?"}</span>
                  <span style={{"fontSize": "13px", "fontWeight": "600", "color": "#545A66"}}>{"Let's talk it through on a 20-minute call."}</span>
                </div>
                <DcLink href={"/contact"} style={{"display": "flex", "alignItems": "center", "gap": "10px", "height": "54px", "padding": "0 20px 0 6px", "borderRadius": "16px", "background": "#C2323F", "color": "#FFFFFF", "fontSize": "15px", "fontWeight": "700", "textDecoration": "none", "boxShadow": "inset 0 1px 0 rgba(255,255,255,0.28), 0 10px 22px -10px rgba(194,50,63,0.7)"}}>
                  <img src={"/assets/66baedd13e96fd14d8f78d471b6115cf.png"} alt={""} style={{"width": "42px", "height": "42px", "display": "block", "borderRadius": "12px", "objectFit": "cover", "border": "2px solid rgba(255,255,255,0.9)", "boxSizing": "border-box"}} />
                  <span>{"Book a call with Siva"}</span>
                  <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#FFFFFF"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M5 12h14M13 5l7 7-7 7"} /></svg>
                </DcLink>
              </div>
            </div>
          </div>
          <div style={{"gridColumn": "span 5", "display": "flex", "flexDirection": "column", "gap": "10px", "justifyContent": "center"}}>
            {dcList(dcGet(S, "meta")).map((__it, __i) => { const S6 = { ...S, "m": __it, $index: __i }; return (<React.Fragment key={__i}>
              <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "padding": "18px 20px", "borderRadius": "16px", "background": "#FFFFFF", "border": "1px solid #ECEEF1", "boxShadow": "0 1px 2px rgba(20,22,26,0.05)"}}>
                <span style={{"fontSize": "12px", "fontWeight": "700", "letterSpacing": "0.1em", "textTransform": "uppercase", "color": "#545A66"}}>{dcStr(dcGet(S6, "m.k"))}</span>
                <span style={{"fontSize": "15px", "fontWeight": "800", "textAlign": "right"}}>{dcStr(dcGet(S6, "m.v"))}</span>
              </div>
            </React.Fragment>); })}
          </div>
        </div>
        <div style={{"flexGrow": "1", "position": "relative", "borderRadius": "28px", "overflow": "hidden", "boxShadow": "0 16px 36px -18px rgba(20,22,26,0.25)"}}>
          <img src={"/assets/hunt-hero.png"} alt={"Hunt app"} style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} />
          <div style={{"position": "absolute", "left": "20px", "bottom": "20px", "display": "flex", "alignItems": "center", "gap": "10px", "padding": "10px 14px 10px 10px", "borderRadius": "16px", "background": "rgba(255,255,255,0.95)", "boxShadow": "0 12px 26px -14px rgba(20,22,26,0.35)"}}>
            <span style={{"width": "34px", "height": "34px", "borderRadius": "10px", "background": "#C2323F", "display": "flex", "alignItems": "center", "justifyContent": "center"}}>
              <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#FFFFFF"} strokeWidth={"3"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M5 13l4 4L19 7"} /></svg>
            </span>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "1px"}}>
              <span style={{"fontSize": "13px", "fontWeight": "800"}}>{"Live on Google Play"}</span>
              <span style={{"fontSize": "11px", "fontWeight": "600", "color": "#545A66"}}>{"iOS version in progress"}</span>
            </div>
          </div>
        </div>
      </section>
      <section style={{"height": "1390px", "boxSizing": "border-box", "padding": "96px 24px 48px", "display": "flex", "flexDirection": "column", "gap": "48px"}}>
        {dcList(dcGet(S, "story")).map((__it, __i) => { const S4 = { ...S, "b": __it, $index: __i }; return (<React.Fragment key={__i}>
          <article style={{"flex": "1", "boxSizing": "border-box", "padding": "48px 56px", "display": "grid", "gridTemplateColumns": "repeat(12, minmax(0, 1fr))", "gap": "40px", "borderRadius": "28px", "background": "#F7F8FA", "border": "1px solid #ECEEF1", "boxShadow": "inset 0 1px 0 #FFFFFF, 0 1px 2px rgba(20,22,26,0.04), 0 16px 36px -18px rgba(20,22,26,0.2)"}}>
            <div style={{"gridColumn": "span 4", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
              <div style={{"display": "flex", "alignItems": "center", "gap": "14px"}}>
                <span style={{"width": "56px", "height": "56px", "borderRadius": "18px", "background": `${dcStr(dcGet(S4, "b.iconBg"))}`, "boxShadow": `${dcStr(dcGet(S4, "b.iconShadow"))}`, "display": "flex", "alignItems": "center", "justifyContent": "center"}}>
                  <svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={dcGet(S4, "b.iconInk")} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={dcGet(S4, "b.icon")} /></svg>
                </span>
                <span style={{"fontSize": "44px", "fontWeight": "800", "letterSpacing": "-0.04em", "color": "#DADCE1"}}>{dcStr(dcGet(S4, "b.n"))}</span>
              </div>
              <span style={{"fontSize": "13px", "fontWeight": "700", "letterSpacing": "0.1em", "textTransform": "uppercase", "color": "#A3242F"}}>{dcStr(dcGet(S4, "b.label"))}</span>
              <h2 style={{"margin": "0", "fontSize": "32px", "lineHeight": "1.15", "fontWeight": "800", "letterSpacing": "-0.03em"}}>{dcStr(dcGet(S4, "b.title"))}</h2>
            </div>
            <div style={{"gridColumn": "span 8", "display": "flex", "flexDirection": "column", "gap": "20px", "paddingTop": "6px"}}>
              <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "1.7", "color": "#3B3F47", "fontWeight": "500"}}>{dcStr(dcGet(S4, "b.text"))}</p>
              <ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": "10px"}}>
                {dcList(dcGet(S4, "b.points")).map((__it, __i) => { const S9 = { ...S4, "pt": __it, $index: __i }; return (<React.Fragment key={__i}>
                  <li style={{"display": "flex", "alignItems": "flex-start", "gap": "12px", "padding": "14px 16px", "borderRadius": "14px", "background": "#FFFFFF", "border": "1px solid #ECEEF1", "fontSize": "15px", "lineHeight": "1.5", "fontWeight": "600"}}>
                    <span style={{"width": "22px", "height": "22px", "flexShrink": "0", "borderRadius": "7px", "background": `${dcStr(dcGet(S9, "b.bulletBg"))}`, "display": "flex", "alignItems": "center", "justifyContent": "center", "marginTop": "1px"}}>
                      <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={dcGet(S9, "b.bulletInk")} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={dcGet(S9, "b.bulletPath")} /></svg>
                    </span>
                    <span>{dcStr(dcGet(S9, "pt"))}</span>
                  </li>
                </React.Fragment>); })}
              </ul>
            </div>
          </article>
        </React.Fragment>); })}
      </section>
      <section style={{"height": "960px", "boxSizing": "border-box", "padding": "96px 24px 24px", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
        <div style={{"display": "flex", "alignItems": "flex-end", "justifyContent": "space-between", "gap": "48px", "padding": "0 24px"}}>
          <div style={{"display": "flex", "flexDirection": "column", "alignItems": "flex-start", "gap": "16px"}}>
            <span style={{"display": "flex", "alignItems": "center", "gap": "10px", "padding": "8px 16px 8px 10px", "borderRadius": "999px", "background": "#FFFFFF", "border": "1px solid #ECEEF1", "boxShadow": "0 1px 2px rgba(20,22,26,0.06)", "color": "#A3242F", "fontSize": "13px", "fontWeight": "700"}}>
              <span style={{"display": "block", "width": "8px", "height": "8px", "borderRadius": "8px", "background": "#C2323F"}} />
              <span>{"Screens"}</span>
            </span>
            <h2 style={{"margin": "0", "fontSize": "44px", "lineHeight": "1.08", "fontWeight": "800", "letterSpacing": "-0.035em"}}>
              {"A closer look at "}<span style={{"color": "#C2323F"}}>{"the product."}</span>
            </h2>
          </div>
        </div>
        <div style={{"flexGrow": "1", "display": "grid", "gridTemplateColumns": "repeat(12, minmax(0, 1fr))", "gridTemplateRows": "420px 1fr", "gap": "16px"}}>
          {dcList(dcGet(S, "shots")).map((__it, __i) => { const S5 = { ...S, "g": __it, $index: __i }; return (<React.Fragment key={__i}>
            <figure style={{"gridColumn": `span ${dcStr(dcGet(S5, "g.span"))}`, "margin": "0", "position": "relative", "borderRadius": "24px", "background": `${dcStr(dcGet(S5, "g.bg"))}`, "border": "1px solid #ECEEF1", "overflow": "hidden", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "boxShadow": "inset 0 1px 0 #FFFFFF, 0 14px 30px -18px rgba(20,22,26,0.22)"}}>
              <img src={dcStr(dcGet(S5, "g.img"))} alt={dcStr(dcGet(S5, "g.caption"))} style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} />
              <figcaption style={{"position": "absolute", "left": "14px", "bottom": "14px", "padding": "8px 14px", "borderRadius": "12px", "background": "rgba(255,255,255,0.95)", "boxShadow": "0 8px 20px -12px rgba(20,22,26,0.3)", "fontSize": "13px", "fontWeight": "700", "color": "#14161A"}}>
                {dcStr(dcGet(S5, "g.caption"))}
              </figcaption>
            </figure>
          </React.Fragment>); })}
        </div>
      </section>
      <section style={{"height": "360px", "boxSizing": "border-box", "padding": "72px 24px 24px"}}>
        <div style={{"height": "100%", "boxSizing": "border-box", "padding": "0 48px", "display": "flex", "alignItems": "center", "gap": "40px", "borderRadius": "28px", "background": "#14161A", "color": "#FFFFFF", "boxShadow": "0 24px 48px -24px rgba(20,22,26,0.6)"}}>
          <div style={{"flexShrink": "0", "width": "260px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "700", "letterSpacing": "0.1em", "textTransform": "uppercase", "color": "#E7B9BF"}}>{"The results"}</span>
            <span style={{"fontSize": "26px", "fontWeight": "800", "letterSpacing": "-0.02em"}}>{"What changed after launch."}</span>
          </div>
          <div style={{"flexGrow": "1", "display": "flex", "gap": "16px"}}>
            {dcList(dcGet(S, "results")).map((__it, __i) => { const S7 = { ...S, "r": __it, $index: __i }; return (<React.Fragment key={__i}>
              <div style={{"flex": "1", "padding": "28px 24px", "borderRadius": "20px", "background": "rgba(255,255,255,0.06)", "border": "1px solid rgba(255,255,255,0.12)", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
                <span style={{"fontSize": "44px", "fontWeight": "800", "letterSpacing": "-0.03em"}}>{dcStr(dcGet(S7, "r.value"))}</span>
                <span style={{"fontSize": "14px", "lineHeight": "1.45", "fontWeight": "600", "color": "#C9CCD3"}}>{dcStr(dcGet(S7, "r.label"))}</span>
              </div>
            </React.Fragment>); })}
          </div>
        </div>
      </section>
      <section style={{"height": "560px", "boxSizing": "border-box", "padding": "72px 24px 24px", "display": "flex", "gap": "16px"}}>
        <DcLink href={"#video"} style={{"flex": "1", "position": "relative", "borderRadius": "28px", "background": "#2A2D33", "textDecoration": "none", "display": "flex", "alignItems": "center", "justifyContent": "center"}}>
          <span style={{"width": "72px", "height": "72px", "borderRadius": "72px", "background": "rgba(255,255,255,0.95)", "display": "flex", "alignItems": "center", "justifyContent": "center"}}>
            <svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"#C2323F"} aria-hidden={"true"}><path d={"M8 5.5v13l11-6.5Z"} /></svg>
          </span>
          <span style={{"position": "absolute", "left": "16px", "bottom": "16px", "padding": "6px 12px", "borderRadius": "999px", "background": "rgba(20,22,26,0.6)", "fontSize": "12px", "fontWeight": "700", "color": "#FFFFFF"}}>{"Client video · 1:24"}</span>
        </DcLink>
        <div style={{"flex": "1", "boxSizing": "border-box", "padding": "48px 56px", "display": "flex", "flexDirection": "column", "gap": "24px", "borderRadius": "28px", "background": "#F7F8FA", "border": "1px solid #ECEEF1", "boxShadow": "inset 0 1px 0 #FFFFFF, 0 1px 2px rgba(20,22,26,0.04), 0 16px 36px -18px rgba(20,22,26,0.2)"}}>
          <svg width={"44"} height={"44"} viewBox={"0 0 24 24"} fill={"#C2323F"} aria-hidden={"true"}><path d={"M4 18v-5.5C4 8.4 6.2 6 10 5.5V8c-2 .4-3 1.7-3 4h3v6Zm10 0v-5.5c0-4.1 2.2-6.5 6-7V8c-2 .4-3 1.7-3 4h3v6Z"} /></svg>
          <blockquote style={{"margin": "0", "fontSize": "24px", "lineHeight": "1.45", "fontWeight": "700", "letterSpacing": "-0.01em"}}>
            {'"We went from an idea to a live app on Google Play in three weeks. Now local businesses get real customer photos every day."'}
          </blockquote>
          <figcaption style={{"display": "flex", "alignItems": "center", "gap": "14px", "paddingTop": "20px", "borderTop": "1px solid #E3E5E9"}}>
            <span style={{"width": "52px", "height": "52px", "borderRadius": "52px", "background": "#E9EBEF"}} />
            <div style={{"display": "flex", "flexDirection": "column", "gap": "3px"}}>
              <span style={{"fontSize": "16px", "fontWeight": "800"}}>{"[Client name]"}</span>
              <span style={{"fontSize": "13px", "fontWeight": "600", "color": "#545A66"}}>{"[Founder, Hunt]"}</span>
            </div>
          </figcaption>
        </div>
      </section>
      <section style={{"height": "360px", "boxSizing": "border-box", "padding": "72px 24px 24px"}}>
        <div style={{"height": "100%", "boxSizing": "border-box", "padding": "40px 48px", "display": "flex", "alignItems": "center", "gap": "40px", "borderRadius": "28px", "background": "#F7F8FA", "border": "1px solid #ECEEF1", "boxShadow": "inset 0 1px 0 #FFFFFF, 0 1px 2px rgba(20,22,26,0.04), 0 16px 36px -18px rgba(20,22,26,0.2)"}}>
          <div style={{"flexShrink": "0", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "700", "letterSpacing": "0.1em", "textTransform": "uppercase", "color": "#A3242F"}}>{"Built with"}</span>
            <span style={{"fontSize": "26px", "fontWeight": "800"}}>{"Tech used"}</span>
          </div>
          <div style={{"flexGrow": "1", "display": "flex", "flexWrap": "wrap", "gap": "10px"}}>
            {dcList(dcGet(S, "stack")).map((__it, __i) => { const S8 = { ...S, "t": __it, $index: __i }; return (<React.Fragment key={__i}>
              <span style={{"height": "52px", "display": "flex", "alignItems": "center", "gap": "10px", "padding": "0 18px 0 6px", "borderRadius": "16px", "background": "#FFFFFF", "border": "1px solid #ECEEF1", "boxShadow": "0 1px 2px rgba(20,22,26,0.05), 0 6px 14px -8px rgba(20,22,26,0.1)", "fontSize": "15px", "fontWeight": "800"}}>
                <span style={{"width": "38px", "height": "38px", "borderRadius": "11px", "background": "#F7F8FA", "border": "1px solid #ECEEF1", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "justifyContent": "center"}}>
                  <img src={dcStr(dcGet(S8, "t.logo"))} alt={""} style={{"width": "22px", "height": "22px", "display": "block", "objectFit": "contain"}} />
                </span>
                <span>{dcStr(dcGet(S8, "t.name"))}</span>
              </span>
            </React.Fragment>); })}
          </div>
        </div>
      </section>
      <section style={{"height": "240px", "boxSizing": "border-box", "padding": "0 24px 24px"}}>
        <DcLink href={"/portfolio/seatsnaps"} style={{"height": "100%", "boxSizing": "border-box", "padding": "32px 48px", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "40px", "borderRadius": "28px", "background": "#F7F8FA", "border": "1px solid #ECEEF1", "boxShadow": "inset 0 1px 0 #FFFFFF, 0 1px 2px rgba(20,22,26,0.04), 0 16px 36px -18px rgba(20,22,26,0.2)", "textDecoration": "none", "color": "#14161A"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "700", "letterSpacing": "0.1em", "textTransform": "uppercase", "color": "#545A66"}}>{"Next case study"}</span>
            <span style={{"fontSize": "44px", "fontWeight": "800", "letterSpacing": "-0.04em"}}>{"SeatSnaps"}</span>
            <span style={{"fontSize": "16px", "fontWeight": "600", "color": "#545A66"}}>{"A full QR ticketing system, built in 3 months."}</span>
          </div>
          <span style={{"width": "72px", "height": "72px", "borderRadius": "22px", "background": "#C2323F", "display": "flex", "alignItems": "center", "justifyContent": "center", "flexShrink": "0", "boxShadow": "inset 0 1px 0 rgba(255,255,255,0.3), 0 12px 26px -12px rgba(194,50,63,0.6)"}}>
            <svg width={"28"} height={"28"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#FFFFFF"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M5 12h14M13 5l7 7-7 7"} /></svg>
          </span>
        </DcLink>
      </section>
      <DC_Consultation />
      <DC_Footer />
    </div>
    </>
  );
};

export default function HuntCaseStudy(props) {
  return <Component {...props} />;
}
