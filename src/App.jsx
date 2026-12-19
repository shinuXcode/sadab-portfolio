import { Navigate } from 'react-router-dom';
import { Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { ThemeProvider } from './ThemeContext';
import { SiteContentProvider, useSiteContent } from './SiteContentContext';
import { isPageOn } from './utils/features';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIGuideWidget from './components/AIGuideWidget';
import CommandPalette from './components/CommandPalette';
import ShortcutsHelp from './components/ShortcutsHelp';
import DevTerminal from './components/DevTerminal';
import ErrorBoundary from './ErrorBoundary';
import PageSkeleton from './components/PageSkeleton';
const Simulations=lazy(()=>import('./pages/Simulations'));const Home=lazy(()=>import('./pages/Home'));const About=lazy(()=>import('./pages/About'));const Projects=lazy(()=>import('./pages/Projects'));const Skills=lazy(()=>import('./pages/Skills'));const Contact=lazy(()=>import('./pages/Contact'));const Lab=lazy(()=>import('./pages/Lab'));const Gallery=lazy(()=>import('./pages/Gallery'));const Admin=lazy(()=>import('./pages/Admin'));const ControlRoomGallery=lazy(()=>import('./pages/ControlRoomGallery'));const NotFound=lazy(()=>import('./pages/NotFound'));const Now=lazy(()=>import('./pages/Now'));const Guestbook=lazy(()=>import('./pages/Guestbook'));const Preview=lazy(()=>import('./pages/Preview'));
function AnalyticsTracker(){const {content}=useSiteContent();const location=useLocation();useEffect(()=>{if(content.settings?.enableAnalytics===false)return;fetch('/api/analytics/visit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({path:location.pathname})}).catch(()=>{})},[location.pathname,content.settings?.enableAnalytics]);return null}
function Shell(){
 const location=useLocation();const {content}=useSiteContent();const settings=content.settings||{};const ui=settings.features?.interface||{};const isControlRoom=location.pathname.startsWith('/control-room');const maintenance=settings.maintenanceMode&&!isControlRoom;
 return <div className="app-shell">{!isControlRoom&&<Navbar/>}<AnalyticsTracker/><main style={{flex:1}}>{maintenance?<div className="page error-page"><div className="container error-inner"><span className="error-code">OFF</span><h1>Back in a bit.</h1><p>The portfolio is temporarily in maintenance mode.</p></div></div>:<Suspense fallback={<PageSkeleton/>}><Routes>
 <Route path="/" element={<Home/>}/>
 <Route path="/about" element={isPageOn(content,'about')?<About/>:<Navigate to="/" replace/>}/>
 <Route path="/projects" element={isPageOn(content,'projects')?<Projects/>:<Navigate to="/" replace/>}/>
 <Route path="/skills" element={isPageOn(content,'about')?<Navigate to="/about#skills" replace/>:<Navigate to="/" replace/>}/>
 <Route path="/simulations" element={isPageOn(content,'simulations')?<Simulations/>:<Navigate to="/" replace/>}/>
 <Route path="/lab" element={isPageOn(content,'projects')?<Navigate to="/projects" replace/>:<Navigate to="/" replace/>}/>
 <Route path="/gallery" element={isPageOn(content,'gallery')&&settings.enableGallery!==false?<Gallery/>:<Navigate to="/" replace/>}/>
 <Route path="/now" element={isPageOn(content,'now')?<Now/>:<Navigate to="/" replace/>}/>
 <Route path="/guestbook" element={isPageOn(content,'guestbook')&&settings.enableGuestbook!==false?<Guestbook/>:<Navigate to="/" replace/>}/>
 <Route path="/preview" element={<Preview/>}/>
 <Route path="/contact" element={isPageOn(content,'contact')?<Contact/>:<Navigate to="/" replace/>}/>
 <Route path="/control-room" element={<Admin/>}/>
 <Route path="/control-room/gallery-editor" element={<ControlRoomGallery/>}/>
 <Route path="*" element={<NotFound/>}/>
 </Routes></Suspense>}</main>
 {!isControlRoom&&<>{settings.features?.interface?.footer!==false&&<Footer/>}{settings.enableAIGuide!==false&&ui.aiAssistant!==false&&<AIGuideWidget/>}{ui.commandPalette!==false&&<><CommandPalette/><ShortcutsHelp/></>}{settings.enableTerminal!==false&&ui.terminal!==false&&<DevTerminal/>}</>}
 </div>;
}
export default function App(){return <ErrorBoundary><ThemeProvider><SiteContentProvider><Shell/></SiteContentProvider></ThemeProvider></ErrorBoundary>}
