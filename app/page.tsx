"use client";

import { ChangeEvent, useEffect, useState } from "react";
import {
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  CircleHelp,
  CloudUpload,
  Download,
  Gem,
  ImagePlus,
  Layers3,
  LayoutDashboard,
  Menu,
  Shirt,
  Sparkles,
  WandSparkles,
  X,
} from "lucide-react";

type Category = "Jewellery" | "Apparel";
type Style = "Luxury editorial" | "Minimal studio" | "Festive campaign" | "Lifestyle";

export default function Home() {
  const [category, setCategory] = useState<Category>("Jewellery");
  const [style, setStyle] = useState<Style>("Luxury editorial");
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [notice, setNotice] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [briefReady, setBriefReady] = useState(false);

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setNotice("Please choose an image file (JPG, PNG or WEBP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setNotice("Please choose an image smaller than 10 MB.");
      return;
    }
    const nextUrl = URL.createObjectURL(file);
    setImageUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return nextUrl;
    });
    setFileName(file.name);
    setNotice("");
    setBriefReady(false);
  }

  function createBrief() {
    if (!imageUrl) {
      setNotice("Upload a product photo first to create your campaign brief.");
      return;
    }
    setBriefReady(true);
    setNotice("Your creative brief is ready. AI image generation will be connected in the next build stage.");
  }

  function downloadBrief() {
    const brief = [
      "PRODUCTPIXEL AI — CREATIVE BRIEF",
      "",
      `Category: ${category}`,
      `Product: ${productName || "Not specified"}`,
      `Creative direction: ${style}`,
      `Product details: ${description || "Not specified"}`,
      "",
      "Create a premium, high-converting advertising visual. Preserve the exact product design, shape, colour and key details from the reference photograph.",
      "Do not invent product features or alter the product itself.",
    ].join("\n");
    const blob = new Blob([brief], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "productpixel-creative-brief.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="app-shell min-h-screen lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className={`fixed inset-y-0 left-0 z-30 flex w-[248px] flex-col border-r border-[#eeebf3] bg-white px-5 py-6 transition-transform lg:static lg:translate-x-0 ${mobileMenu ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#211a36] text-white shadow-lg shadow-violet-200">
            <Sparkles size={20} />
          </div>
          <div>
            <p className="text-[17px] font-extrabold tracking-tight text-[#211e2b]">ProductPixel</p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8d849e]">Creative studio</p>
          </div>
          <button onClick={() => setMobileMenu(false)} className="ml-auto rounded-lg p-2 text-gray-400 lg:hidden" aria-label="Close menu"><X size={18} /></button>
        </div>

        <div className="mt-11">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#aaa3b5]">Workspace</p>
          <nav className="mt-3 space-y-1">
            <a href="#" className="sidebar-link flex items-center gap-3 rounded-xl bg-[#f0edff] px-3 py-3 text-sm font-semibold text-[#6948e8]"><LayoutDashboard size={17} /> Dashboard <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#7957f5]" /></a>
            <a href="#studio" className="sidebar-link flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#777181]"><WandSparkles size={17} /> Creative studio</a>
            <a href="#creations" className="sidebar-link flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#777181]"><Layers3 size={17} /> My creations</a>
          </nav>
        </div>

        <div className="mt-9">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#aaa3b5]">Explore</p>
          <nav className="mt-3 space-y-1">
            <a href="#jewellery" onClick={() => setCategory("Jewellery")} className="sidebar-link flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#777181]"><Gem size={17} /> Jewellery</a>
            <a href="#apparel" onClick={() => setCategory("Apparel")} className="sidebar-link flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#777181]"><Shirt size={17} /> Apparel</a>
          </nav>
        </div>

        <div className="mt-auto rounded-2xl bg-[#211a36] p-4 text-white">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10"><Sparkles size={17} /></div>
          <p className="mt-4 text-sm font-semibold">Make every product stand out.</p>
          <p className="mt-1 text-xs leading-5 text-white/60">Your creative workspace for product-led campaigns.</p>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#c9baff]"><span className="h-1.5 w-1.5 rounded-full bg-[#a68cff]" /> Early access</div>
        </div>
        <div className="mt-5 flex items-center gap-3 border-t border-[#f0edf4] pt-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eee9ff] text-xs font-bold text-[#704fe5]">PP</div>
          <div className="min-w-0"><p className="truncate text-xs font-semibold text-[#353040]">My workspace</p><p className="text-[10px] text-[#9992a3]">Starter account</p></div>
          <ChevronDown size={15} className="ml-auto text-[#9992a3]" />
        </div>
      </aside>

      {mobileMenu && <button aria-label="Close menu overlay" onClick={() => setMobileMenu(false)} className="fixed inset-0 z-20 bg-black/20 lg:hidden" />}

      <section className="min-w-0">
        <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-[#eeebf3] bg-white/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileMenu(true)} className="rounded-lg p-2 text-[#655d70] lg:hidden" aria-label="Open menu"><Menu size={20} /></button>
            <div><p className="text-xs font-medium text-[#9992a3]">Workspace / <span className="text-[#5e566c]">Dashboard</span></p><p className="mt-0.5 text-sm font-bold text-[#292533]">Good ideas deserve great visuals.</p></div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden rounded-full border border-[#e9e4f1] px-3 py-1.5 text-[11px] font-semibold text-[#777181] sm:inline-flex">Early access</span>
            <button className="relative rounded-xl border border-[#eeebf3] p-2.5 text-[#777181]" aria-label="Notifications"><Bell size={17} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#7957f5]" /></button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#211a36] text-xs font-bold text-white">RK</div>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="relative overflow-hidden rounded-[28px] bg-[#211a36] px-6 py-8 text-white shadow-soft sm:px-9 sm:py-10">
            <div className="soft-grid absolute inset-0 opacity-30" />
            <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -right-4 -top-16 h-56 w-56 rounded-full border border-white/10" />
            <div className="relative max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4c9ff]"><Sparkles size={12} /> Your product creative workspace</div>
              <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-[42px]">Turn product photos into<br className="hidden sm:block" /> <span className="text-[#bba9ff]">scroll-stopping stories.</span></h1>
              <p className="mt-3 max-w-lg text-sm leading-6 text-white/65 sm:text-[15px]">Build a creative direction for your next jewellery or apparel campaign. One product photo is where it starts.</p>
              <a href="#studio" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-[#33265a] transition hover:bg-[#eee9ff]">Open creative studio <ArrowRight size={15} /></a>
            </div>
            <div className="absolute bottom-7 right-9 hidden h-32 w-32 items-center justify-center rounded-[30px] border border-white/15 bg-white/[0.06] backdrop-blur-sm lg:flex"><div className="flex h-20 w-20 items-center justify-center rounded-[24px] bg-gradient-to-br from-[#d9ccff] to-[#8060ed] text-[#38275f] shadow-xl"><ImagePlus size={34} /></div></div>
          </div>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9a93a5]">Start creating</p><h2 className="mt-1 text-xl font-bold tracking-tight text-[#282432]">Your creative studio</h2></div>
            <p className="text-xs text-[#918a9c]">A simple workflow. A stronger product story.</p>
          </div>

          <div id="studio" className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.12fr)_minmax(330px,0.88fr)]">
            <div className="rounded-[24px] border border-[#eeebf3] bg-white p-5 shadow-[0_8px_35px_rgba(35,25,65,0.035)] sm:p-7">
              <div className="flex items-center justify-between"><div><h3 className="text-sm font-bold text-[#302b3b]">01. Add your product</h3><p className="mt-1 text-xs text-[#9690a0]">Start with a clear product photograph.</p></div><span className="rounded-lg bg-[#f4f1ff] px-2.5 py-1.5 text-[10px] font-bold text-[#7656e8]">STEP 01</span></div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button onClick={() => setCategory("Jewellery")} className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${category === "Jewellery" ? "border-[#9278f4] bg-[#f7f4ff]" : "border-[#eeebf3] hover:border-[#cfc5f5]"}`}><span className={`flex h-9 w-9 items-center justify-center rounded-lg ${category === "Jewellery" ? "bg-[#e9e1ff] text-[#704fe5]" : "bg-[#f5f3f7] text-[#81798d]"}`}><Gem size={17} /></span><span><span className="block text-xs font-bold text-[#393342]">Jewellery</span><span className="mt-0.5 block text-[10px] text-[#9992a3]">Fine details & shine</span></span>{category === "Jewellery" && <Check size={15} className="ml-auto text-[#7656e8]" />}</button>
                <button onClick={() => setCategory("Apparel")} className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${category === "Apparel" ? "border-[#9278f4] bg-[#f7f4ff]" : "border-[#eeebf3] hover:border-[#cfc5f5]"}`}><span className={`flex h-9 w-9 items-center justify-center rounded-lg ${category === "Apparel" ? "bg-[#e9e1ff] text-[#704fe5]" : "bg-[#f5f3f7] text-[#81798d]"}`}><Shirt size={17} /></span><span><span className="block text-xs font-bold text-[#393342]">Apparel</span><span className="mt-0.5 block text-[10px] text-[#9992a3]">Texture & styling</span></span>{category === "Apparel" && <Check size={15} className="ml-auto text-[#7656e8]" />}</button>
              </div>

              <label className="mt-5 block cursor-pointer">
                <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handleUpload} />
                <div className={`upload-glow flex min-h-[220px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed p-5 text-center transition hover:border-[#8e73ef] ${imageUrl ? "border-[#a28df1]" : "border-[#d9d3e4]"}`}>
                  {imageUrl ? <><img src={imageUrl} alt="Uploaded product preview" className="max-h-[190px] max-w-full rounded-xl object-contain" /><p className="mt-3 max-w-full truncate text-xs font-semibold text-[#5b5369]">{fileName}</p><span className="mt-1 text-[10px] text-[#8f879c]">Click to replace image</span></> : <><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#7957f5] shadow-sm"><CloudUpload size={25} /></div><p className="mt-4 text-sm font-bold text-[#393342]">Drop your product photo here</p><p className="mt-1 text-xs text-[#9690a0]">or click to browse your files</p><span className="mt-4 rounded-lg border border-[#e8e3ef] bg-white px-3 py-2 text-[10px] font-bold text-[#655b77]">Choose image</span><p className="mt-3 text-[10px] text-[#aaa3b3]">JPG, PNG or WEBP · Up to 10 MB</p></>}
                </div>
              </label>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label><span className="text-xs font-semibold text-[#514a5d]">Product name <span className="font-normal text-[#aaa3b3]">(optional)</span></span><input value={productName} onChange={(e) => setProductName(e.target.value)} placeholder={category === "Jewellery" ? "e.g. Gold statement necklace" : "e.g. Linen summer co-ord"} className="mt-2 w-full rounded-xl border border-[#eae6ef] bg-[#fcfbfd] px-3.5 py-3 text-xs text-[#393342] outline-none transition placeholder:text-[#b2acba] focus:border-[#9a82f0] focus:ring-2 focus:ring-[#eee9ff]" /></label>
                <label><span className="text-xs font-semibold text-[#514a5d]">Product details <span className="font-normal text-[#aaa3b3]">(optional)</span></span><input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Colour, material, occasion..." className="mt-2 w-full rounded-xl border border-[#eae6ef] bg-[#fcfbfd] px-3.5 py-3 text-xs text-[#393342] outline-none transition placeholder:text-[#b2acba] focus:border-[#9a82f0] focus:ring-2 focus:ring-[#eee9ff]" /></label>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="rounded-[24px] border border-[#eeebf3] bg-white p-5 shadow-[0_8px_35px_rgba(35,25,65,0.035)] sm:p-7">
                <div className="flex items-center justify-between"><div><h3 className="text-sm font-bold text-[#302b3b]">02. Choose a direction</h3><p className="mt-1 text-xs text-[#9690a0]">Set the mood for your campaign.</p></div><span className="rounded-lg bg-[#f4f1ff] px-2.5 py-1.5 text-[10px] font-bold text-[#7656e8]">STEP 02</span></div>
                <div className="mt-5 space-y-2">
                  {(["Luxury editorial", "Minimal studio", "Festive campaign", "Lifestyle"] as Style[]).map((item, index) => (
                    <button key={item} onClick={() => { setStyle(item); setBriefReady(false); }} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${style === item ? "border-[#9a82f0] bg-[#f8f6ff]" : "border-[#eeebf3] hover:border-[#d6cafa]"}`}>
                      <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold ${style === item ? "bg-[#eae3ff] text-[#7656e8]" : "bg-[#f6f4f8] text-[#8f879c]"}`}>{["✦", "◌", "✺", "⌂"][index]}</span>
                      <span className="text-xs font-semibold text-[#484151]">{item}</span>
                      {style === item && <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-[#7957f5] text-white"><Check size={12} /></span>}
                    </button>
                  ))}
                </div>
                <div className="mt-6 rounded-xl bg-[#faf9fc] p-4"><div className="flex items-center gap-2 text-xs font-semibold text-[#5d566b]"><CircleHelp size={15} className="text-[#9278e9]" /> Creative tip</div><p className="mt-2 text-[11px] leading-5 text-[#8c8498]">Use a clean, well-lit photo. Keep the product fully visible and avoid filters that change its real colour.</p></div>
              </div>

              <div className="rounded-[24px] border border-[#eeebf3] bg-white p-5 shadow-[0_8px_35px_rgba(35,25,65,0.035)] sm:p-7">
                <div className="flex items-center justify-between"><div><h3 className="text-sm font-bold text-[#302b3b]">03. Build your brief</h3><p className="mt-1 text-xs text-[#9690a0]">Prepare your campaign direction.</p></div><span className="rounded-lg bg-[#f4f1ff] px-2.5 py-1.5 text-[10px] font-bold text-[#7656e8]">STEP 03</span></div>
                <button onClick={createBrief} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#7957f5] px-4 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#7957f5]/20 transition hover:bg-[#6945e8]"><WandSparkles size={16} /> Create campaign brief <ArrowRight size={15} /></button>
                {notice && <p role="status" className="mt-3 text-[11px] leading-5 text-[#7656e8]">{notice}</p>}
                {briefReady && <div className="mt-4 rounded-xl border border-[#e9e3fa] bg-[#faf8ff] p-4"><div className="flex items-center gap-2 text-xs font-bold text-[#51416f]"><Check size={15} /> Brief prepared</div><p className="mt-2 text-[11px] leading-5 text-[#82788f]">Your {category.toLowerCase()} campaign direction is ready in the {style.toLowerCase()} style.</p><button onClick={downloadBrief} className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#704fe5] hover:underline"><Download size={14} /> Download brief</button></div>}
                <p className="mt-3 text-center text-[10px] leading-4 text-[#aaa3b3]">This first version prepares a creative brief. AI image generation is not connected yet.</p>
              </div>
            </div>
          </div>

          <div id="creations" className="mt-8 rounded-[24px] border border-[#eeebf3] bg-white p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9a93a5]">Your library</p><h2 className="mt-1 text-lg font-bold text-[#282432]">Recent creations</h2></div><span className="rounded-full bg-[#f5f3f8] px-3 py-1.5 text-[10px] font-semibold text-[#8c8498]">Coming soon</span></div>
            <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#e7e2ed] bg-[#fcfbfd] px-5 py-10 text-center"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f0edff] text-[#7957f5]"><Layers3 size={21} /></div><p className="mt-3 text-xs font-bold text-[#514a5d]">Your creative library starts here</p><p className="mt-1 max-w-sm text-[11px] leading-5 text-[#9992a3]">Generated campaign visuals and saved projects will appear here once image generation and project storage are connected.</p></div>
          </div>

          <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-[#eae6ef] py-5 text-[10px] text-[#a39cab] sm:flex-row"><span>© 2026 ProductPixel AI. Made for product-first brands.</span><span>Build your brand. One pixel at a time.</span></footer>
        </div>
      </section>
    </main>
  );
}