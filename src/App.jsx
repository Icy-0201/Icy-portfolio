import PixelSnow from './PixelSnow';
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaBriefcase,
  FaPenNib, FaCube, FaLayerGroup, FaGlobe, FaMagic
} from 'react-icons/fa'
import Grainient from './components/Grainient'

export default function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 个人信息
  const profile = {
    name: "陈颖彤",
    titles: "APP/WEB/操作系统/小程序/3D",
    exp: "UI/UX设计师",
    location: "广州 · 黄埔",
    phone: "15920382641",
    email: "648725057@qq.com",
    salary: "期望薪资 10-11K/月",
    school: "广州大学 · 数码广告专业",
    intro: "十一年全链路设计经验，可独立完成从需求分析、视觉规范、界面设计到动效落地的全流程工作。深耕政企后台、数据可视化、品牌VI、电商网页四大领域，擅长克制高级的科技视觉表达，具备成熟的项目把控能力与多场景设计落地经验。",
    stats: [
      { label: "从业年限", value: "11年" },
      { label: "落地项目", value: "20+" },
      { label: "设计规范体系", value: "6套" },
      { label: "品牌全案", value: "8个" }
    ]
  }

  // 精选项目
  const projects = [
    {
      title: "测绘地理信息可视化系统",
      company: "广州建通测绘地理信息技术股份有限公司",
      tags: ["数据可视化", "后台系统", "3D建模", "动效设计"],
      desc: "独立制定产品UI设计规范，统一全端视觉风格；负责后台操作系统、可视化大屏、移动端、小程序全链路界面设计，输出三维模型渲染与可视化动效。",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
      reverse: false
    },
    {
      title: "政企政务管理平台",
      company: "广州都市圈网络科技有限公司",
      tags: ["政企UI", "AntDesign", "小程序", "平面物料"],
      desc: "独立负责产品项目线，对接政府用户参与需求原型设计；基于AntDesign定制企业级UI规范，配套公众号、画册、展会物料等全案宣传设计。",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
      reverse: true
    },
    {
      title: "高端会所品牌VI全案",
      company: "香港纽菲斯国际有限公司",
      tags: ["品牌VI", "LOGO设计", "空间视觉", "活动物料"],
      desc: "从零搭建品牌VI形象体系，独立完成LOGO、视觉规范、广州/上海双会所空间软装视觉与平面物料全案，主导发布会现场设计与月度营销视觉输出。",
      image: "https://images.unsplash.com/photo-1634986666667-f7557c305f68?auto=format&fit=crop&w=1600&q=80",
      reverse: false
    },
    {
      title: "跨境电商视觉体系搭建",
      company: "广州盛创文化发展有限公司",
      tags: ["官网设计", "电商店铺", "包装设计", "产品摄影"],
      desc: "负责PC官网、淘宝、阿里国际站、速卖通等多平台视觉定位与设计，配套产品包装、印刷物料、商业摄影修图全链路视觉输出与日常维护。",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a4db?auto=format&fit=crop&w=1600&q=80",
      reverse: true
    }
  ]

  // 个人优势能力
  const advantages = [
    {
      icon: <FaLayerGroup size={28} />,
      title: "全端UI设计",
      desc: "Web后台、数据可视化、APP、小程序、桌面端全场景界面设计，适配政企与ToB产品场景"
    },
    {
      icon: <FaPenNib size={28} />,
      title: "品牌视觉全案",
      desc: "从LOGO、VI规范到线下空间、展会物料、营销素材的品牌全链路视觉落地能力"
    },
    {
      icon: <FaCube size={28} />,
      title: "3D建模与动效",
      desc: "3Dmax建模渲染、AE交互动效输出，提升数据可视化与产品界面的视觉表现力"
    },
    {
      icon: <FaMagic size={28} />,
      title: "设计体系搭建",
      desc: "独立制定产品设计规范与组件库，统一团队视觉标准，提升设计协作效率"
    },
    {
      icon: <FaGlobe size={28} />,
      title: "电商视觉设计",
      desc: "多平台电商店铺视觉定位、产品详情、包装印刷、商业摄影后期全流程经验"
    },
    {
      icon: <FaBriefcase size={28} />,
      title: "全流程项目把控",
      desc: "从需求分析、原型输出、界面设计到落地跟进，独立负责完整项目线的能力"
    }
  ]

  // 导航菜单
  const navItems = [
    { label: "关于我", href: "#about" },
    { label: "精选项目", href: "#works" },
    { label: "专业能力", href: "#skills" },
    { label: "联系我", href: "#contact" }
  ]

  return (
    <div className="min-h-screen bg-bg-deep">
      {/* 固定导航栏 */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrollY > 60 ? 'bg-bg-deep/85 backdrop-blur-md border-b border-border' : 'bg-transparent'
        }`}
      >
        <div className="container-box h-20 flex items-center justify-between">
          <a href="#hero" className="text-xl font-bold text-gradient">ICY.DESIGN</a>
          <nav className="flex items-center gap-10">
            {navItems.map(item => (
              <a
                key={item.href}
                href={item.href}
                className="text-text-secondary hover:text-accent transition-colors text-sm tracking-wide"
              >
                {item.label}
              </a>
            ))}
            <a
  href="#contact"
  className="px-6 py-2.5 text-white font-medium rounded-md hover:opacity-90 transition-all text-sm"
  style={{ background: 'linear-gradient(135deg, #8640FF 0%, #4C58FF 100%)' }}
>
  联系洽谈
</a>
          </nav>
        </div>
      </motion.header>

                 {/* 1. 全屏Hero首页（3D作品头图背景 + 像素雪花效果） */}
<section id="hero" className="relative h-screen w-full overflow-hidden">
  <img
    src="/hero-bg.png"
    alt="3D森林设计作品"
    className="absolute inset-0 w-full h-full object-cover opacity-80"
  />
  <div className="absolute inset-0 bg-gradient-to-b from-bg-deep/80 via-bg-deep/60 to-bg-deep" />

  {/* 像素雪花背景效果 */}
  <PixelSnow
  color="#e1caff"
  flakeSize={0.006}
  minFlakeSize={1}
  pixelResolution={320}
  speed={1}
  density={0.12}
  direction={130}
  brightness={0.3}
  className="z-10"
/>

  <div className="relative h-full container-box flex flex-col justify-center z-20">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <p className="text-text-secondary text-lg mb-4 tracking-wide">2022-2026 DESIGN</p>
      <h1 className="text-7xl font-bold mb-6" style={{ color: '#ddcbff' }}>
        <span>ICY  PROJECT</span>
      </h1>
      <h2 className="text-2xl text-text-primary mb-8 font-light tracking-wide">
        {profile.titles}
      </h2>
      <p className="text-text-secondary max-w-2xl text-lg leading-relaxed mb-12">
        {profile.exp} · 专注政企UI、数据可视化、品牌视觉全案设计
      </p>
      <div className="flex gap-5">
        <a
          href="#works"
          className="px-8 py-3.5 text-white font-medium rounded-md transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #8640FF 0%, #4C58FF 100%)' }}
        >
          作品集
        </a>
        <a
          href="#contact"
          className="px-8 py-3.5 rounded-md transition-all hover:opacity-80 font-medium backdrop-blur-sm"
          style={{
            background: 'linear-gradient(rgba(11, 15, 26, 0.8), rgba(11, 15, 26, 0.8)) padding-box, linear-gradient(135deg, #8640FF, #4C58FF) border-box',
            border: '1px solid transparent',
            color: '#c4beff'
          }}
        >
          联系我
        </a>
      </div>
    </motion.div>
  </div>

  <motion.div
    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-text-muted text-sm z-20"
    animate={{ y: [0, 10, 0] }}
    transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
  >
    向下滚动
  </motion.div>
</section>

      {/* ===== 头图下方：动态渐变背景区域 ===== */}
      <div className="relative w-full">
        {/* 背景层：动态渐变，铺在最底层 */}
        <div className="absolute inset-0 w-full h-full z-0">
          <Grainient
            color1="#540052"
    color2="#22135f"
    color3="#705b84"
    timeSpeed={0.25}
    colorBalance={0}
    warpStrength={1}
    warpFrequency={5}
    warpSpeed={2}
    warpAmplitude={50}
    blendAngle={0}
    blendSoftness={0.05}
    rotationAmount={500}
    noiseScale={2}
    grainAmount={0.1}
    grainScale={2}
    grainAnimated={false}
    contrast={1.5}
    gamma={1}
    saturation={1}
    centerX={0}
    centerY={0}
    zoom={0.9}
  />
        </div>

        {/* 内容层：浮在背景上方，半透明模块透出背景 */}
        <div className="relative z-10">
                              {/* 2. 个人经历模块 */}
          <section id="about" className="py-32">
            <div className="container-box">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-5 gap-16"
              >
                <div className="col-span-2">
                  {/* 圆形头像 250x250 */}
                  <div 
                    className="rounded-full overflow-hidden bg-bg-card/30 backdrop-blur-md card-glow border border-border/30 mb-8 mx-auto"
                    style={{ width: '250px', height: '250px' }}
                  >
                    <img
                      src="/photo.png"
                      alt="个人头像"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-3xl font-bold mb-2 text-center">{profile.name}</h3>
                  <p className="text-text-secondary mb-8 text-center">{profile.exp}</p>
                  
                  <div className="space-y-4 text-text-secondary max-w-[250px] mx-auto">
                    <div className="flex items-center gap-3">
                      <FaPhone className="text-accent text-sm" />
                      <span>{profile.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaEnvelope className="text-accent text-sm" />
                      <span>{profile.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaMapMarkerAlt className="text-accent text-sm" />
                      <span>{profile.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaBriefcase className="text-accent text-sm" />
                      <span>{profile.salary}</span>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <button 
                      className="mt-10 flex items-center gap-2 px-6 py-3 rounded-md hover:opacity-80 transition-all text-sm font-medium backdrop-blur-sm"
                      style={{
                        background: 'linear-gradient(rgba(11, 15, 26, 0.5), rgba(11, 15, 26, 0.5)) padding-box, linear-gradient(135deg, #8640FF, #4C58FF) border-box',
                        border: '1px solid transparent',
                        color: '#c4beff'
                      }}
                    >
                      下载完整简历
                    </button>
                  </div>
                </div>

                <div className="col-span-3 flex flex-col justify-center">
                  <h2 className="text-4xl font-bold mb-8 text-gradient">个人介绍</h2>
                  <p className="text-text-secondary text-lg leading-relaxed mb-6">
                    {profile.intro}
                  </p>
                  <p className="text-text-muted mb-10">
                    毕业于 {profile.school}，精通 Ps、Ai、Ae、3Dmax、CDR、PR 等设计软件。
                  </p>

                                     {/* 工作经历 - 时间与标题左对齐 */}
                  <h3 className="text-xl font-bold mb-6 text-text-primary">工作经历</h3>
                  <div className="space-y-10">

                    {/* 经历1（带向下连接线） */}
                    <div className="relative">
                      {/* 分段时间线 */}
                      <div 
                        className="absolute border-l border-dashed"
                        style={{ 
                          left: '160px', 
                          top: '20px', 
                          bottom: '-2.875rem',
                          borderColor: 'rgba(229, 214, 255, 0.3)'
                        }}
                      />

                      {/* 时间文字 - 左边缘与标题对齐，文字右对齐靠近圆点 */}
                      <div 
                        className="absolute text-right"
                        style={{ 
                          left: '0',
                          top: '0',
                          width: '200',
                          fontSize: '16px', 
                          color: '#ffffff',
                          lineHeight: '24px'
                        }}
                      >
                        2022.8-2023.3
                      </div>

                      {/* 空心渐变圆点 */}
                      <svg 
                        className="absolute left-[160px] top-1.5 -translate-x-1/2"
                        width="14" 
                        height="14" 
                        viewBox="0 0 14 14"
                      >
                        <defs>
                          <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#8640FF" />
                            <stop offset="100%" stopColor="#4C58FF" />
                          </linearGradient>
                        </defs>
                        <circle 
                          cx="7" 
                          cy="7" 
                          r="5" 
                          fill="none" 
                          stroke="url(#ringGradient)" 
                          strokeWidth="2"
                        />
                      </svg>
                        
                      {/* 正文内容 */}
                      <div className="pl-[190px]">
                        <h4 className="text-lg font-semibold text-text-primary mb-3 leading-6">
                          广东金土信息科技有限公司（建通测绘） / 高级UI设计师
                        </h4>
                        <ul className="space-y-2.5">
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>独立制定符合公司产品的 UI 设计规范以及统一产品设计风格。</span>
                          </li>
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>负责公司后台操作系统、可视化系统、移动端、小程序的界面 UI 设计。</span>
                          </li>
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>制作可视化系统动效设计与输出。</span>
                          </li>
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>负责公司项目所需的模型建模及渲染输出。</span>
                          </li>
                    
                        </ul>
                      </div>
                    </div>

                    {/* 经历2（带向下连接线） */}
                    <div className="relative">
                      <div 
                        className="absolute border-l border-dashed"
                        style={{ 
                          left: '160px', 
                          top: '20px', 
                          bottom: '-2.875rem',
                          borderColor: 'rgba(229, 214, 255, 0.3)'
                        }}
                      />

                      <div 
                        className="absolute text-right"
                        style={{ 
                          left: '0',
                          top: '0',
                          width: '200',
                          fontSize: '16px', 
                          color: '#ffffff',
                          lineHeight: '24px'
                        }}
                      >
                        2019.7-2022.3
                      </div>

                      <svg 
                        className="absolute left-[160px] top-1.5 -translate-x-1/2"
                        width="14" 
                        height="14" 
                        viewBox="0 0 14 14"
                      >
                        <defs>
                          <linearGradient id="ringGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#8640FF" />
                            <stop offset="100%" stopColor="#4C58FF" />
                          </linearGradient>
                        </defs>
                        <circle 
                          cx="7" 
                          cy="7" 
                          r="5" 
                          fill="none" 
                          stroke="url(#ringGradient2)" 
                          strokeWidth="2"
                        />
                      </svg>
                        
                      <div className="pl-[190px]">
                        <h4 className="text-lg font-semibold text-text-primary mb-3 leading-6">
                          广州都市圈网络科技有限公司 / 高级UI设计师
                        </h4>
                        <ul className="space-y-2.5">
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>独立负责产品与项目线，参与原型需求分析并给出设计维度的建议，进行UI 设计。项目面向政府部门用户群体。</span>
                          </li>
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>负责公司产品系统、移动端、小程序的 UI 设计。</span>
                          </li>
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                            
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>根据 Ant Design 设计框架，配合设计总监做出适合公司的 UI 设计规范。</span>
                          </li>
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>负责公司公众号宣传与平面宣传资料设计，包括画册、海报、会展资料等。</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* 经历3（带向下连接线） */}
                    <div className="relative">
                      <div 
                        className="absolute border-l border-dashed"
                        style={{ 
                          left: '160px', 
                          top: '20px', 
                          bottom: '-2.875rem',
                          borderColor: 'rgba(229, 214, 255, 0.3)'
                        }}
                      />

                      <div 
                        className="absolute text-right"
                        style={{ 
                          left: '0',
                          top: '0',
                          width: '200',
                          fontSize: '16px', 
                          color: '#ffffff',
                          lineHeight: '24px'
                        }}
                      >
                        2018.3-2019.5
                      </div>

                      <svg 
                        className="absolute left-[160px] top-1.5 -translate-x-1/2"
                        width="14" 
                        height="14" 
                        viewBox="0 0 14 14"
                      >
                        <defs>
                          <linearGradient id="ringGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#8640FF" />
                            <stop offset="100%" stopColor="#4C58FF" />
                          </linearGradient>
                        </defs>
                        <circle 
                          cx="7" 
                          cy="7" 
                          r="5" 
                          fill="none" 
                          stroke="url(#ringGradient3)" 
                          strokeWidth="2"
                        />
                      </svg>
                        
                      <div className="pl-[190px]">
                        <h4 className="text-lg font-semibold text-text-primary mb-3 leading-6">
                          知习行技术有限公司 / UI设计师
                        </h4>
                        <ul className="space-y-2.5">
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>根据客户需求，进行对产品定位与构思。</span>
                          </li>
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>设计规范整体风格，并做出交互原型，界面设计等，切图标注输出等工作。</span>
                          </li>
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>跟进产品的开发进度与后期设计调整。</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* 经历4（带向下连接线） */}
                    <div className="relative">
                      <div 
                        className="absolute text-right"
                        style={{ 
                          left: '0',
                          top: '0',
                          width: '200',
                          fontSize: '16px', 
                          color: '#ffffff',
                          lineHeight: '24px'
                        }}
                      >
                        2017.5-2018.2
                      </div>

                      <svg 
                        className="absolute left-[160px] top-1.5 -translate-x-1/2"
                        width="14" 
                        height="14" 
                        viewBox="0 0 14 14"
                      >
                        <defs>
                          <linearGradient id="ringGradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#8640FF" />
                            <stop offset="100%" stopColor="#4C58FF" />
                          </linearGradient>
                        </defs>
                        <circle 
                          cx="7" 
                          cy="7" 
                          r="5" 
                          fill="none" 
                          stroke="url(#ringGradient4)" 
                          strokeWidth="2"
                        />
                      </svg>
                        
                      <div className="pl-[190px]">
                        <h4 className="text-lg font-semibold text-text-primary mb-3 leading-6">
                          香港纽菲斯国际有限公司 / 品牌设计
                        </h4>
                        <ul className="space-y-2.5">
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>策划公司新会所 VI 形象规范，包括品牌 logo。独立完成广州部、上海部新会所视觉设计与平面宣传资料，并主导会所装修软装设计与整体风格布局。</span>
                          </li>
                          <li className="relative pl-4 text-text-secondary text-sm leading-relaxed">
                            <span 
                              className="text-accent absolute left-0"
                              style={{ fontSize: '8px', lineHeight: '22px' }}
                            >◆</span>
                            <span>负责公司发布会现场物料设计与展会布置等工作，提供公司内部每期主题营销设计。</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-6 mt-12">
                    {profile.stats.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-bg-card/30 backdrop-blur-md p-6 rounded-lg border border-border/30 text-center card-glow"
                      >
                        <div className="text-3xl font-bold text-accent mb-2">{item.value}</div>
                        <div className="text-text-muted text-sm">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 3. 精选项目模块 */}
          <section id="works" className="py-32">
            <div className="container-box">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mb-20"
              >
                <h2 className="text-4xl font-bold mb-4 text-gradient">精选项目</h2>
                <p className="text-text-secondary max-w-xl">
                  覆盖政企、测绘、品牌、电商四大领域，均为独立主导落地项目
                </p>
              </motion.div>

              <div className="space-y-24">
                {projects.map((project, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="grid grid-cols-2 gap-12 items-center"
                  >
                    <div className={`overflow-hidden rounded-lg card-glow ${project.reverse ? 'order-2' : 'order-1'}`}>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>

                    <div className={`${project.reverse ? 'order-1' : 'order-2'}`}>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {project.tags.map(tag => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-bg-card/60 backdrop-blur-md text-xs text-accent rounded border border-border/50"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-3xl font-bold mb-3">{project.title}</h3>
                      <p className="text-text-muted text-sm mb-6">{project.company}</p>
                      <p className="text-text-secondary leading-relaxed mb-8">
                        {project.desc}
                      </p>
                      <button className="text-accent text-sm border-b border-accent/30 pb-1 hover:border-accent transition-colors">
                        查看案例 →
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. 个人优势模块 */}
          <section id="skills" className="py-32">
            <div className="container-box">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mb-16"
              >
                <h2 className="text-4xl font-bold mb-4 text-gradient">专业能力</h2>
                <p className="text-text-secondary max-w-xl">
                  十年沉淀全链路设计能力，覆盖从品牌策略到视觉落地全流程
                </p>
              </motion.div>

              <div className="grid grid-cols-3 gap-8">
                {advantages.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="bg-bg-card/60 backdrop-blur-md p-10 rounded-lg border border-border/50 card-glow hover:border-accent/30 transition-all"
                  >
                    <div className="text-accent mb-6">{item.icon}</div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-20 bg-bg-card/60 backdrop-blur-md p-10 rounded-lg border border-border/50"
              >
                <h3 className="text-xl font-bold mb-6">软件工具栈</h3>
                <div className="flex flex-wrap gap-4">
                  {['Photoshop', 'Illustrator', 'After Effects', '3Dmax', 'CorelDRAW', 'Premiere', 'AntDesign', 'Dreamweaver'].map(tool => (
                    <span
                      key={tool}
                      className="px-5 py-2.5 bg-bg-secondary/60 text-text-secondary text-sm rounded border border-border/50"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* 5. 整屏底部联系页 */}
          <section id="contact" className="h-screen relative flex items-center">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-deep/80" />
            <div className="container-box w-full relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-3xl"
              >
                <h2 className="text-6xl font-bold mb-8 text-gradient">开启合作</h2>
                <p className="text-text-secondary text-xl mb-12 leading-relaxed">
                  承接政企UI设计、数据可视化、品牌VI全案、电商视觉、线下展会物料等设计项目，欢迎沟通需求。
                </p>

                <div className="space-y-6 text-2xl text-text-primary mb-14">
                  <div className="flex items-center gap-4">
                    <FaPhone className="text-accent text-2xl" />
                    <span>{profile.phone}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <FaEnvelope className="text-accent text-2xl" />
                    <span>{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <FaMapMarkerAlt className="text-accent text-2xl" />
                    <span>{profile.location}</span>
                  </div>
                </div>

                <div className="flex gap-6">
                 <a
  href={`tel:${profile.phone}`}
  className="px-10 py-4 text-white font-bold rounded-md hover:opacity-90 transition-all text-lg"
  style={{ background: 'linear-gradient(135deg, #8640FF 0%, #4C58FF 100%)' }}
>
  电话沟通
</a>
                  <a
  href={`mailto:${profile.email}`}
  className="px-10 py-4 rounded-md hover:opacity-80 transition-all text-lg font-bold backdrop-blur-sm"
  style={{
    background: 'linear-gradient(rgba(11, 15, 26, 0.8), rgba(11, 15, 26, 0.8)) padding-box, linear-gradient(135deg, #8640FF, #4C58FF) border-box',
    border: '2px solid transparent',
    color: '#c4beff'
  }}
>
  发送邮件
</a>
                </div>

                <p className="mt-24 text-text-muted text-sm">
                  © 2026 陈颖彤 · 视觉设计师作品集
                </p>
              </motion.div>
            </div>
          </section>
        </div>
      </div>
      {/* ===== 动态渐变背景区域结束 ===== */}
    </div>
  )
}