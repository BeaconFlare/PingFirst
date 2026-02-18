"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ImageLightbox from "@/components/ImageLightbox";

const USER_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAAx9dQtV1ioo3sDy8RedsMvhG33QASVeiP4y3Tw_VK4AwwMQqdOl-4SBRbzL_J5DlMEf7_qs3vqj428bBPEwKZJpDGrkUzdieiGc6Z3mSJeKQVZb5qHUD8DB0ZMYEk05kmGT4j0WWXIrdoHUtCVdWbxaRpJMrBdVF36d5E3cJdSNEY3vbe7G5FnIQc_kdqDV_qgA7SXFDrP33gdeBzTdywoDpSkWoGTnlrtR6dlNfIbNcRV6gunmy3IedRw3Ba6gZ4WTDZKXrOJTc";

const SARAH_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBnkValIOjwwhhPz58ahf8f28M-lXWFMAUHsa_9zlFQa18zjzJveTOkebwIm34_tj8JnlG7Z60Tz2AQU5H43-k0xRHAWx6n42UOlN9TIg8WIVU2vr5x-hK697YbD3xsrSGNRljB_expcG2RPH-98kQpkl5mooiSnvWe8uYytdSdYkzlJmcHj2sm3J2HzoKfTfOLYxuC7u9X3RSvb6B3DD2MlAyUzmsRF-XeCLgGt4TUAtXBCrLaaX9gHwGwZ4y-rXV8qnCDmRqOf2U";

const SARAH_LIST_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAPOTTlmBUZ-dkePkdNFZ2vYLOj4zcV3texYCfrjTXawGzYLFKu_rzt38r1PWBGh0TSpiylidiH4r7X3yUY8SyM7S1h-agbJdldtFAlRjud8Ow9oqPZzApBMqRrzQ7byH2svh6buFs0LRwSF-L7kPMf1M9yNvXqGZ1CjY24gV0Zy7JGMHKOhzHHDFr_bYecDXrtMYdYCve_NE-jCInhEARM0O9DIdJdVgFD3xU4xZWVf2BBtipeJU0YcRFOg0pFoMhOR0oMhddVbEE";

const JESSICA_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD-O4UEUi_EdA1vtO-FJNE-ppciJtt4XXBT972AmaHbySNpxpKUmcSRC4CfMm-iEqVtsq7IGCz_95t16svSH5x2Ju3VGlRx__flTDgQcBb_3UpDBJ8Uy5AurVbW1drYS4hP_S6rOLWiloFbfIvyrNersakHYBZxwJc-pkjQsfqGxCo9rNIkK6Pe0Pzq_wovCLv-A3R8Qh5lkyFz0ZfiLDvgaslWq9Tyx35XWUqfyGanDQYHsMhbIO77C63vDQJGA00RSSFglUj3yyk";

const CHLOE_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCMixF1Ufro2R0fzxjQ52uHFb2gARlymUQzXy6kqttv948pjm56woxwXdIEx9b0yP3FdopdkvZ4xpPel5-j0ks0fRw52GkLOCXc2fs6QszrSFxIIWY68HZDSYiS0367mMxyB79d1Rfb_VnOOvzWYhMROTOqTz8dwLj2DsUX4-Nce7hsL2aMBgC69B7K-PKitAlGkHnnxjVky5umUMbHtXUZZ59D_K1B4tcTOdxMiJDs6ERPpHJ3PKCAkupoz9Nodh4Y0-pcHJIlbvg";

const CHAT_IMAGE_RECEIVED = "https://picsum.photos/400/300";
const CHAT_IMAGE_SENT = "https://picsum.photos/400/301";

export default function ConversationsContent() {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const open = (src: string) => () => setLightboxSrc(src);
  const close = () => setLightboxSrc(null);

  return (
    <>
      <ImageLightbox
        isOpen={!!lightboxSrc}
        src={lightboxSrc}
        alt="Full size view"
        onClose={close}
      />
      <div className="fixed inset-0 flex flex-col bg-background-light dark:bg-background-dark font-display text-slate-900 overflow-hidden w-screen">
        {/* Navbar */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/10 bg-white dark:bg-slate-900 px-6 md:px-10 py-3 shrink-0 z-50">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo/pingflirt-logo.png"
                alt="PingFlirt"
                width={160}
                height={45}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <label className="hidden md:flex flex-col min-w-40 max-w-64 h-10">
              <div className="flex w-full flex-1 items-stretch rounded-full h-full bg-primary/5">
                <span className="text-primary/60 flex items-center justify-center pl-4 rounded-l-full">
                  <span className="material-symbols-outlined">search</span>
                </span>
                <input
                  className="flex w-full min-w-0 flex-1 border-none bg-transparent focus:outline-0 focus:ring-0 h-full placeholder:text-primary/40 px-4 pl-2 text-base font-normal"
                  placeholder="Search matches..."
                  defaultValue=""
                />
              </div>
            </label>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="flex items-center justify-center rounded-full h-10 w-10 bg-primary/5 text-primary hover:bg-primary/10 transition-colors"
            >
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button
              type="button"
              className="flex items-center justify-center rounded-full h-10 w-10 bg-primary/5 text-primary hover:bg-primary/10 transition-colors"
            >
              <span className="material-symbols-outlined">settings</span>
            </button>
            <button
              type="button"
              onClick={open(USER_AVATAR)}
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary cursor-pointer hover:ring-2 hover:ring-primary/30 transition-shadow shrink-0"
              style={{ backgroundImage: `url("${USER_AVATAR}")` }}
              aria-label="Your profile (click to view)"
            />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-1 min-h-0 w-full overflow-hidden">
          {/* Sidebar - Conversation list */}
          <div className="w-full md:w-1/3 lg:w-1/4 flex flex-col bg-white dark:bg-slate-900 border-r border-primary/10 md:rounded-l-xl overflow-hidden shadow-sm min-w-0">
            <div className="p-4 border-b border-primary/5 flex items-center justify-between shrink-0">
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                Messages
              </h1>
              <button
                type="button"
                className="text-primary rounded-full p-1 hover:bg-primary/10"
              >
                <span className="material-symbols-outlined">edit_square</span>
              </button>
            </div>
            <div className="overflow-y-auto flex-1 min-h-0">
              <Link
                href="/conversations"
                className="flex items-center gap-4 bg-primary/10 px-4 py-4 cursor-pointer border-l-4 border-primary"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setLightboxSrc(SARAH_LIST_AVATAR);
                  }}
                  className="relative shrink-0 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary/50"
                  aria-label="View Sarah profile photo"
                >
                  <div
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14"
                    style={{ backgroundImage: `url("${SARAH_LIST_AVATAR}")` }}
                  />
                  <div className="absolute bottom-0 right-0 size-3.5 rounded-full bg-green-500 border-2 border-white" />
                </button>
                <div className="flex flex-col flex-1 overflow-hidden min-w-0">
                  <div className="flex justify-between items-baseline">
                    <p className="text-slate-900 dark:text-white text-base font-bold truncate">
                      Sarah Jenkins
                    </p>
                    <span className="text-primary text-xs font-semibold shrink-0 ml-2">
                      2m
                    </span>
                  </div>
                  <p className="text-primary text-sm font-medium truncate">
                    Hey, how&apos;s your day going?
                  </p>
                </div>
              </Link>
              <Link
                href="/conversations"
                className="flex items-center gap-4 px-4 py-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-l-4 border-transparent"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setLightboxSrc(JESSICA_AVATAR);
                  }}
                  className="shrink-0 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary/50"
                  aria-label="View Jessica profile photo"
                >
                  <div
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14"
                    style={{ backgroundImage: `url("${JESSICA_AVATAR}")` }}
                  />
                </button>
                <div className="flex flex-col flex-1 overflow-hidden min-w-0">
                  <div className="flex justify-between items-baseline">
                    <p className="text-slate-900 dark:text-white text-base font-bold truncate">
                      Jessica Miller
                    </p>
                    <span className="text-slate-400 text-xs shrink-0 ml-2">1h</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm truncate">
                    That sounds like fun! Let&apos;s...
                  </p>
                </div>
                <div className="size-2 rounded-full bg-primary shrink-0" />
              </Link>
              <Link
                href="/conversations"
                className="flex items-center gap-4 px-4 py-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-l-4 border-transparent opacity-70"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setLightboxSrc(CHLOE_AVATAR);
                  }}
                  className="shrink-0 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary/50"
                  aria-label="View Chloe profile photo"
                >
                  <div
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14"
                    style={{ backgroundImage: `url("${CHLOE_AVATAR}")` }}
                  />
                </button>
                <div className="flex flex-col flex-1 overflow-hidden min-w-0">
                  <div className="flex justify-between items-baseline">
                    <p className="text-slate-900 dark:text-white text-base font-bold truncate">
                      Chloe Chen
                    </p>
                    <span className="text-slate-400 text-xs shrink-0 ml-2">
                      Yesterday
                    </span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm truncate">
                    I really loved that movie too!
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Chat Window (desktop) */}
          <div className="hidden md:flex flex-1 flex-col min-h-0 min-w-0 bg-white dark:bg-slate-900 md:rounded-r-xl overflow-hidden relative shadow-sm">
            <div className="flex items-center justify-between px-6 py-3 border-b border-primary/10 shrink-0">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={open(SARAH_AVATAR)}
                  className="relative shrink-0 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary/50"
                  aria-label="View Sarah profile photo"
                >
                  <div
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                    style={{ backgroundImage: `url("${SARAH_AVATAR}")` }}
                  />
                  <div className="absolute bottom-0 right-0 size-3 rounded-full bg-green-500 border-2 border-white" />
                </button>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <h3 className="text-slate-900 dark:text-white text-base font-bold">
                      Sarah Jenkins
                    </h3>
                    <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      Online
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs italic">
                    Taking a little break...
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="text-slate-400 hover:text-primary transition-colors p-1 rounded-full hover:bg-primary/5"
                  aria-label="Conversation info"
                >
                  <span className="material-symbols-outlined">info</span>
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto p-6 flex flex-col gap-6 bg-[#fdfafb] dark:bg-slate-800/50">
              <div className="flex justify-center">
                <span className="bg-slate-200/50 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                  Today
                </span>
              </div>
              <div className="flex gap-3 max-w-[80%]">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 shrink-0 mt-auto"
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCEYrtfvPUMyLNaHonjglCkr-ERIKPdY_5NbhhVm0Aj6K6aDKx6e1P7QpgIu78AP_pq4szyE0Mky0tTwDO4BkJK35ikhuFW9R2oA8rv_q81elZIlnShYTCbb9-PYZLMmAsIZrb6hBfsdtrKBTEVqkp63RG1NKrZi0Nxi6XTKtZVlF930rjw7vZGhfCok1z36GuXl9U0I47Z_MPGHAQXDYEgmJSOt_lv7PYAoZ_LOLR9A-hR3rPpAus3u0J1Pc6UYqIZMGePg7TS-NU")`,
                  }}
                  role="img"
                  aria-hidden
                />
                <div className="flex flex-col gap-1">
                  <div className="bg-[#ffe8f0] dark:bg-primary/20 text-slate-800 dark:text-slate-200 p-4 rounded-xl rounded-bl-none shadow-sm">
                    <p className="text-sm">
                      Hi there! I saw you&apos;re also into photography. What&apos;s
                      your favorite camera to use? 📸
                    </p>
                  </div>
                  <span className="text-[10px] text-slate-400 ml-1">
                    10:42 AM
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 self-end max-w-[80%]">
                <div className="bg-[#f0e8ff] dark:bg-accent-purple/20 text-slate-800 dark:text-slate-200 p-4 rounded-xl rounded-br-none shadow-sm">
                  <p className="text-sm">
                    Hey Sarah! I&apos;m currently obsessed with my Fuji X100V. The
                    film simulations are just amazing.
                  </p>
                </div>
                <span className="text-[10px] text-slate-400 mr-1 flex items-center gap-1">
                  10:45 AM{" "}
                  <span className="material-symbols-outlined text-[12px] text-primary">
                    done_all
                  </span>
                </span>
              </div>
              {/* Received image message */}
              <div className="flex gap-3 max-w-[80%]">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 shrink-0 mt-auto"
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCEYrtfvPUMyLNaHonjglCkr-ERIKPdY_5NbhhVm0Aj6K6aDKx6e1P7QpgIu78AP_pq4szyE0Mky0tTwDO4BkJK35ikhuFW9R2oA8rv_q81elZIlnShYTCbb9-PYZLMmAsIZrb6hBfsdtrKBTEVqkp63RG1NKrZi0Nxi6XTKtZVlF930rjw7vZGhfCok1z36GuXl9U0I47Z_MPGHAQXDYEgmJSOt_lv7PYAoZ_LOLR9A-hR3rPpAus3u0J1Pc6UYqIZMGePg7TS-NU")`,
                  }}
                  role="img"
                  aria-hidden
                />
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={open(CHAT_IMAGE_RECEIVED)}
                    className="bg-[#ffe8f0] dark:bg-primary/20 rounded-xl rounded-bl-none shadow-sm overflow-hidden max-w-[280px] text-left focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <img
                      src={CHAT_IMAGE_RECEIVED}
                      alt="Shared by Sarah"
                      className="w-full aspect-video object-cover block cursor-pointer"
                    />
                  </button>
                  <span className="text-[10px] text-slate-400 ml-1">
                    10:46 AM
                  </span>
                </div>
              </div>
              {/* Sent image message */}
              <div className="flex flex-col items-end gap-1 self-end max-w-[80%]">
                <button
                  type="button"
                  onClick={open(CHAT_IMAGE_SENT)}
                  className="bg-[#f0e8ff] dark:bg-accent-purple/20 rounded-xl rounded-br-none shadow-sm overflow-hidden max-w-[280px] focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <img
                    src={CHAT_IMAGE_SENT}
                    alt="Shared by you"
                    className="w-full aspect-video object-cover block cursor-pointer"
                  />
                </button>
                <span className="text-[10px] text-slate-400 mr-1 flex items-center gap-1">
                  10:47 AM{" "}
                  <span className="material-symbols-outlined text-[12px] text-primary">
                    done_all
                  </span>
                </span>
              </div>
              <div className="flex gap-3 max-w-[80%]">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 shrink-0 mt-auto"
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDWm0FGGjBSJqvN1UCsIWBejMTHP3HYxWKNIlBW5ps5b6Ix3ZK8xdfvzTcCmpZNF7oycEU0AHzTUG_F3Ho59Wp8TpTUiqyZ3JlfLbyx5w6vOHt0AmrEUQ06tRlsksAHii36YNqu-LTKzHVnJmzMtpmg_Ntt9ZOBUv764ADE6vlVsNEo66JiRV_oeIjTP9nornoApBaay0qriATWeSWRYKzJ87wTnsI4T7qt8LfbUFDQdlhVgJTpoac5z9CcZFL5X-mZttcLIobwBwo")`,
                  }}
                  role="img"
                  aria-hidden
                />
                <div className="flex flex-col gap-1">
                  <div className="bg-[#ffe8f0] dark:bg-primary/20 text-slate-800 dark:text-slate-200 p-4 rounded-xl rounded-bl-none shadow-sm">
                    <p className="text-sm">Hey, how&apos;s your day going?</p>
                  </div>
                  <span className="text-[10px] text-slate-400 ml-1">
                    10:48 AM
                  </span>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 shrink-0"
                  style={{
                    backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuANXquR29yUSreCGNhiTtw4GSayii2HmchYGAog_UzwB3eX40s8bqDOaZIwW2l4gNQNQRW71dHnK_Z9J_ygq63iyAYE7YY8ESoMDLjsN1nrDgDxrSMii1xIvh9AMGW1WCzJlAY7xygzZwf3JuQkmPq3eyHmUwHy6QfufALxndck5BkSAQimzAxiD3ywVy_2Q7OfY4feKkehdazrQqRYeHQC9IBY_bpxyQker8ekiLHRBli8K5TZY7re8sF_bUPTR4PBzPD2wSvjUp8")`,
                  }}
                  role="img"
                  aria-hidden
                />
                <div className="bg-slate-100 dark:bg-slate-700 flex gap-1 p-3 rounded-full px-4">
                  <div className="size-1.5 bg-slate-400 rounded-full animate-bounce" />
                  <div
                    className="size-1.5 bg-slate-400 rounded-full animate-bounce"
                    style={{ animationDelay: "-0.15s" }}
                  />
                  <div
                    className="size-1.5 bg-slate-400 rounded-full animate-bounce"
                    style={{ animationDelay: "-0.3s" }}
                  />
                </div>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 border-t border-primary/10 relative shrink-0">
              <div className="absolute -top-12 right-6 flex items-center gap-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur px-3 py-1.5 rounded-full shadow-lg border border-primary/20">
                <span className="material-symbols-outlined text-primary text-base">
                  bolt
                </span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  12 Sparks remaining
                </span>
              </div>
              <div className="flex items-end gap-3">
                <button
                  type="button"
                  className="mb-2 flex items-center justify-center w-10 h-10 rounded-full text-slate-400 hover:text-primary hover:bg-primary/5 transition-colors shrink-0"
                  aria-label="Send image"
                  title="Send image"
                >
                  <span className="material-symbols-outlined">image</span>
                </button>
                <div className="flex-1 relative">
                  <textarea
                    className="w-full rounded-full border-none bg-background-light dark:bg-slate-800 px-6 py-3 pr-20 focus:ring-2 focus:ring-primary/30 resize-none min-h-[48px] max-h-32 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
                    placeholder="Type a spicy message..."
                    rows={1}
                    defaultValue=""
                  />
                  <span className="absolute right-6 bottom-3 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    0/250
                  </span>
                </div>
                <button
                  type="button"
                  className="bg-gradient-to-r from-primary to-[#ff8bb3] text-white rounded-full p-3 shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
                >
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            </div>
          </div>
        </main>

        <button
          type="button"
          className="md:hidden fixed bottom-6 right-6 bg-primary text-white p-4 rounded-full shadow-2xl z-50"
          aria-label="Open chat"
        >
          <span className="material-symbols-outlined">chat</span>
        </button>
      </div>
    </>
  );
}
