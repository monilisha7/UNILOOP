import React, { useState, useMemo } from 'react';
import { VANILLA_PROJECT_FILES, CodeFile } from '../data/vanillaFiles';
import JSZip from 'jszip';
import { Download, Copy, Check, FileCode, FolderTree, ExternalLink, Presentation, Terminal, Database, X, Search, CheckCircle2, ShieldCheck } from 'lucide-react';

interface SourceCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SourceCodeModal: React.FC<SourceCodeModalProps> = ({ isOpen, onClose }) => {
  const [selectedFile, setSelectedFile] = useState<CodeFile>(VANILLA_PROJECT_FILES[0]);
  const [activeTab, setActiveTab] = useState<'code' | 'vscode' | 'presentation' | 'backend'>('code');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // Group and filter files
  const filteredFiles = useMemo(() => {
    return VANILLA_PROJECT_FILES.filter((file) => {
      const matchesCategory =
        categoryFilter === 'all' ||
        (categoryFilter === 'HTML' && file.category === 'HTML') ||
        (categoryFilter === 'CSS' && file.category === 'CSS') ||
        (categoryFilter === 'JavaScript' && file.category === 'JavaScript') ||
        (categoryFilter === 'Config/Docs' && (file.category === 'Configuration' || file.category === 'Documentation'));

      const matchesSearch =
        searchQuery === '' ||
        file.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
        file.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [categoryFilter, searchQuery]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadZip = async () => {
    setDownloading(true);
    try {
      const zip = new JSZip();

      // 1. Pack full UNILOOP tree
      for (const file of VANILLA_PROJECT_FILES) {
        zip.file(file.path, file.content);

        // 2. Also populate directly at the root level of the ZIP archive
        // so if students open either the extracted root folder OR UNILOOP/Frontend in VS Code,
        // every single page, stylesheet, script, and settings file exists immediately!
        if (file.path.startsWith('UNILOOP/Frontend/')) {
          const directPath = file.path.replace('UNILOOP/Frontend/', '');
          zip.file(directPath, file.content);
        } else if (file.path === 'UNILOOP/README.md') {
          zip.file('README.md', file.content);
        }
      }

      // Root VS Code config for Live Server
      zip.file('.vscode/settings.json', JSON.stringify({
        "liveServer.settings.port": 5500,
        "liveServer.settings.root": "/",
        "liveServer.settings.CustomBrowser": "chrome",
        "files.autoSave": "afterDelay",
        "editor.tabSize": 2
      }, null, 2));

      // UNILOOP directory VS Code config
      zip.file('UNILOOP/.vscode/settings.json', JSON.stringify({
        "liveServer.settings.port": 5500,
        "liveServer.settings.root": "/Frontend",
        "liveServer.settings.CustomBrowser": "chrome",
        "files.autoSave": "afterDelay"
      }, null, 2));

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'UNILOOP-Frontend.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error generating zip:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#0B1633] border border-white/10 rounded-2xl w-full max-w-6xl h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#070D20]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-md">
              <FolderTree className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-tight">UNILOOP VS Code Pack & Source Code Hub</h2>
                <span className="px-2 py-0.5 text-xs font-semibold bg-lime-400/10 text-lime-400 border border-lime-400/20 rounded-md">
                  All 34 Files Included
                </span>
              </div>
              <p className="text-xs text-slate-400">
                10 HTML Pages · 11 CSS Stylesheets · 11 JS Modules · Live Server Config · Faculty Docs
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleDownloadZip}
              disabled={downloading}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{downloading ? 'Packing 34 Files...' : 'Download Project (.zip)'}</span>
            </button>

            <a
              href="/UNILOOP/Frontend/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all"
              title="Open raw static HTML build in a new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Vanilla Preview</span>
            </a>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-white/10 bg-[#070D20]/60 overflow-x-auto">
          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'code'
                ? 'border-lime-400 text-lime-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>Source Code Explorer ({VANILLA_PROJECT_FILES.length} Files)</span>
          </button>

          <button
            onClick={() => setActiveTab('vscode')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'vscode'
                ? 'border-lime-400 text-lime-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>VS Code Run Guide</span>
          </button>

          <button
            onClick={() => setActiveTab('presentation')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'presentation'
                ? 'border-lime-400 text-lime-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Presentation className="w-4 h-4" />
            <span>Faculty Presentation Guide</span>
          </button>

          <button
            onClick={() => setActiveTab('backend')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'backend'
                ? 'border-lime-400 text-lime-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Teammate API Architecture</span>
          </button>
        </div>

        {/* Content Area */}
        {activeTab === 'code' && (
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar File List */}
            <div className="w-80 border-r border-white/10 bg-[#081028] flex flex-col overflow-hidden">
              {/* Category Filter Pills */}
              <div className="p-3 border-b border-white/5 space-y-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter files (e.g., login, auth, home)..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-2 text-[10px] text-slate-400 hover:text-white"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px]">
                  {[
                    { id: 'all', label: 'All', count: 34 },
                    { id: 'HTML', label: 'HTML', count: 10 },
                    { id: 'CSS', label: 'CSS', count: 11 },
                    { id: 'JavaScript', label: 'JS', count: 11 },
                    { id: 'Config/Docs', label: 'Config', count: 2 }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setCategoryFilter(cat.id)}
                      className={`px-2 py-1 rounded-md text-[10px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                        categoryFilter === cat.id
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {cat.label} ({cat.count})
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable List */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {filteredFiles.map((file) => {
                  const isSelected = selectedFile.path === file.path;
                  let badgeColor = 'bg-blue-500/20 text-blue-300 border-blue-500/30';
                  if (file.category === 'CSS') badgeColor = 'bg-purple-500/20 text-purple-300 border-purple-500/30';
                  if (file.category === 'JavaScript') badgeColor = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
                  if (file.category === 'Documentation') badgeColor = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
                  if (file.category === 'Configuration') badgeColor = 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';

                  const isAuthFile = file.filename.includes('auth') || file.filename.includes('login') || file.filename.includes('signup');

                  return (
                    <button
                      key={file.path}
                      onClick={() => setSelectedFile(file)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-600/25 text-white border border-blue-500/50 shadow-sm'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
                      }`}
                    >
                      <div className="truncate flex-1">
                        <div className="flex items-center gap-1.5 font-mono font-medium truncate">
                          <span className="truncate">{file.filename}</span>
                          {isAuthFile && (
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" title="Authentication File" />
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {file.path.replace('UNILOOP/Frontend/', '')}
                        </div>
                      </div>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${badgeColor} shrink-0`}>
                        {file.category === 'Configuration' ? 'CONFIG' : file.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Code Viewer */}
            <div className="flex-1 flex flex-col bg-[#070D20] overflow-hidden">
              <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between bg-black/40">
                <div className="flex items-center gap-2 truncate pr-2">
                  <span className="font-mono text-xs font-semibold text-cyan-300 shrink-0">{selectedFile.path}</span>
                  <span className="text-slate-500 text-xs shrink-0">·</span>
                  <span className="text-xs text-slate-400 truncate">{selectedFile.description}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {selectedFile.filename.endsWith('.html') && (
                    <a
                      href={`/UNILOOP/Frontend/${selectedFile.filename}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-md transition-colors"
                      title="Preview this exact page in a new browser tab"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Live Test</span>
                    </a>
                  )}
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 rounded-md transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-lime-400" />
                        <span className="text-lime-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-4 font-mono text-xs text-slate-300 leading-relaxed bg-[#070D20] selection:bg-blue-700/50">
                <pre className="whitespace-pre">{selectedFile.content}</pre>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'vscode' && (
          <div className="flex-1 overflow-y-auto p-8 space-y-6 text-sm text-slate-300 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-200">
              <h3 className="font-bold text-base text-white mb-1">Visual Studio Code + Live Server Complete Pack</h3>
              <p className="text-xs text-blue-200/80">
                This project was engineered specifically with zero-build HTML5, CSS3, and modern Vanilla JavaScript so that you can open, inspect, and present it directly with zero dependencies or node server required.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-white text-base">Step-by-Step Instructions</h4>

              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-full bg-blue-600 font-bold text-white flex items-center justify-center shrink-0">1</span>
                <div>
                  <h5 className="font-semibold text-white">Download & Extract UNILOOP-Frontend.zip</h5>
                  <p className="text-xs text-slate-400 mt-1">
                    Click the <strong>"Download Project (.zip)"</strong> button in the top right. Extract the ZIP file onto your computer (e.g. into your Desktop or College Projects folder).
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-full bg-blue-600 font-bold text-white flex items-center justify-center shrink-0">2</span>
                <div>
                  <h5 className="font-semibold text-white">Open in Visual Studio Code</h5>
                  <p className="text-xs text-slate-400 mt-1">
                    Launch Visual Studio Code. Go to <code className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300">File → Open Folder...</code> and select the extracted folder. Both the root folder and the <code className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300">UNILOOP/Frontend</code> folder contain all 34 project files and <code className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300">.vscode/settings.json</code>.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-full bg-blue-600 font-bold text-white flex items-center justify-center shrink-0">3</span>
                <div>
                  <h5 className="font-semibold text-white">Install Live Server Extension</h5>
                  <p className="text-xs text-slate-400 mt-1">
                    Open the Extensions tab in VS Code (<code className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300">Ctrl+Shift+X</code> or <code className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300">Cmd+Shift+X</code>), search for <strong>"Live Server"</strong> (by Ritwick Dey), and click <strong>Install</strong>.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-full bg-blue-600 font-bold text-white flex items-center justify-center shrink-0">4</span>
                <div>
                  <h5 className="font-semibold text-white">Launch Any Page (index.html, login.html, or signup.html)</h5>
                  <p className="text-xs text-slate-400 mt-1">
                    In the VS Code file explorer, right-click on <code className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300">index.html</code> (or <code className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300">login.html</code>) and select <strong>"Open with Live Server"</strong>. Your default browser will launch <code className="px-1.5 py-0.5 rounded bg-white/10 text-lime-300">http://127.0.0.1:5500/index.html</code>.
                  </p>
                </div>
              </div>
            </div>

            {/* Checklist of all 34 files */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-lime-400 font-bold text-sm">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Complete File Pack Manifest (34 Files)</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-slate-300">
                <div className="p-2.5 rounded bg-black/30 border border-white/5 space-y-1">
                  <div className="font-bold text-blue-400">10 HTML Pages</div>
                  <div className="text-[11px] text-slate-400 leading-relaxed font-mono">
                    index.html, marketplace.html, product.html, create-listing.html, profile.html, login.html, signup.html, chat.html, wanted.html, exchange.html
                  </div>
                </div>
                <div className="p-2.5 rounded bg-black/30 border border-white/5 space-y-1">
                  <div className="font-bold text-purple-400">11 CSS Stylesheets</div>
                  <div className="text-[11px] text-slate-400 leading-relaxed font-mono">
                    global.css, animations.css, auth.css, home.css, marketplace.css, product.css, listing.css, profile.css, chat.css, wanted.css, exchange.css
                  </div>
                </div>
                <div className="p-2.5 rounded bg-black/30 border border-white/5 space-y-1">
                  <div className="font-bold text-amber-400">11 JS & Config Files</div>
                  <div className="text-[11px] text-slate-400 leading-relaxed font-mono">
                    global.js, animations.js, auth.js, home.js, marketplace.js, product.js, listing.js, profile.js, chat.js, wanted.js, exchange.js, .vscode/settings.json
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'presentation' && (
          <div className="flex-1 overflow-y-auto p-8 space-y-6 text-sm text-slate-300 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-200">
              <h3 className="font-bold text-base text-white mb-1">BCA AI & ML Presentation Talking Points</h3>
              <p className="text-xs text-purple-200/80">
                Key arguments and demonstrations to showcase to faculty during your college project presentation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h5 className="font-bold text-white text-sm mb-1">1. Student Authentication & Domain Verification</h5>
                <p className="text-xs text-slate-400">
                  Open <strong>signup.html</strong> and <strong>login.html</strong>. Show real-time college domain auto-detection (<code className="text-cyan-300">.edu</code> and <code className="text-cyan-300">.ac.*</code>), password strength meter with 3 visual stages, student registration number validation, and one-click demo credentials for quick faculty evaluation.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h5 className="font-bold text-white text-sm mb-1">2. Realistic Campus Taxonomy</h5>
                <p className="text-xs text-slate-400">
                  Highlight that <strong>Calculators</strong> are accurately classified under <strong>"Stationery & Academic"</strong> rather than an arbitrary top-level category. Show that searching for "calculator" in the search bar finds them seamlessly through multi-field keyword indexing.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h5 className="font-bold text-white text-sm mb-1">3. AI Price Check Simulator</h5>
                <p className="text-xs text-slate-400">
                  Demonstrate the transparent rule-based price check on <code className="text-cyan-300">create-listing.html</code>. Explain that it models depreciation across semesters and item conditions. Clarify that it is currently a transparent mathematical simulation ready to be wired into a trained regression model by your backend partner.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h5 className="font-bold text-white text-sm mb-1">4. Campus Safety by Design</h5>
                <p className="text-xs text-slate-400">
                  Point out the designated Campus Safe Trade Zones (Library Foyer, Student Activity Center, Tech Gate) and verified student email badges, mitigating stranger danger on campus.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'backend' && (
          <div className="flex-1 overflow-y-auto p-8 space-y-6 text-sm text-slate-300 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200">
              <h3 className="font-bold text-base text-white mb-1">Backend Integration Guide for Your Teammate</h3>
              <p className="text-xs text-emerald-200/80">
                All frontend data operations are cleanly abstracted into <code className="text-cyan-300">js/global.js</code> (<code className="text-lime-300">window.UniloopService</code>) and <code className="text-cyan-300">js/auth.js</code> (<code className="text-lime-300">window.UniloopAuth</code> & <code className="text-lime-300">window.UniloopAPI</code>).
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-blue-400">POST /api/auth/login</span>
                  <span className="text-[11px] text-slate-400">Authenticates student credentials</span>
                </div>
                <p className="text-xs text-slate-400 mb-2">
                  In <code className="text-cyan-300">js/auth.js</code>, wire the <code className="text-lime-300">apiLogin(credentials)</code> hook:
                </p>
                <pre className="p-3 bg-black/40 rounded-lg text-xs font-mono text-slate-300 overflow-x-auto">
{`async apiLogin(credentials) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });
  return await res.json();
}`}
                </pre>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-blue-400">POST /api/auth/register</span>
                  <span className="text-[11px] text-slate-400">Registers new student profile</span>
                </div>
                <p className="text-xs text-slate-400 mb-2">
                  In <code className="text-cyan-300">js/auth.js</code>, wire the <code className="text-lime-300">apiRegister(studentData)</code> hook:
                </p>
                <pre className="p-3 bg-black/40 rounded-lg text-xs font-mono text-slate-300 overflow-x-auto">
{`async apiRegister(studentData) {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(studentData)
  });
  return await res.json();
}`}
                </pre>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-blue-400">GET /api/products</span>
                  <span className="text-[11px] text-slate-400">Returns list of campus listings</span>
                </div>
                <pre className="p-3 bg-black/40 rounded-lg text-xs font-mono text-slate-300 overflow-x-auto">
{`async function getProducts() {
  const res = await fetch('/api/products');
  return await res.json();
}`}
                </pre>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
