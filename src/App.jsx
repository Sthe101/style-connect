import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Scissors, Search, Star, MapPin, Calendar, Clock, ChevronRight, ChevronLeft,
  User, LogOut, Plus, Edit3, Trash2, Image as ImageIcon, Heart, Filter,
  Sparkles, Award, TrendingUp, Users, DollarSign, Phone, Mail, Lock,
  Eye, EyeOff, Check, X, Upload, Camera, Settings, Bell, Home, Briefcase,
  MessageSquare, ChevronDown, Menu, ArrowRight, ArrowLeft, BarChart3,
  Clock3, Verified, Bookmark, Send, AlertCircle, CheckCircle2, Crown,
  Globe, Instagram, Facebook
} from "lucide-react";
import "./styles.css";

// ============================================================================
// SEED DATA — Pretoria-based beauty technicians
// ============================================================================
// Custom monoline category icons — clean, editorial, single-stroke
const BarberIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="17" r="3"/>
    <circle cx="18" cy="17" r="3"/>
    <line x1="8.5" y1="15" x2="20" y2="4"/>
    <line x1="15.5" y1="15" x2="4" y2="4"/>
  </svg>
);
const HairIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 11a7 7 0 0 1 14 0"/>
    <path d="M5 11c0 3 1 6 3 8"/>
    <path d="M19 11c0 3-1 6-3 8"/>
    <path d="M9 13v6"/>
    <path d="M15 13v6"/>
  </svg>
);
const BraidsIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3c2 2 2 4 0 6s-2 4 0 6 2 4 0 6"/>
    <path d="M16 3c-2 2-2 4 0 6s2 4 0 6-2 4 0 6"/>
    <path d="M12 3c0 3 0 5 0 8s0 5 0 10"/>
  </svg>
);
const NailsIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 4c0-1 1-2 3-2s3 1 3 2v9c0 2-1 4-3 4s-3-2-3-4z"/>
    <path d="M9 8h6"/>
  </svg>
);
const LashesIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 14c3-4 6-6 10-6s7 2 10 6"/>
    <path d="M5 11l-1-3"/>
    <path d="M9 9l-0.5-3.5"/>
    <path d="M12 8.5V5"/>
    <path d="M15 9l0.5-3.5"/>
    <path d="M19 11l1-3"/>
  </svg>
);
const MakeupIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 3h4l-1 5h-2z"/>
    <rect x="9" y="8" width="6" height="13" rx="1"/>
    <line x1="9" y1="13" x2="15" y2="13"/>
  </svg>
);

const CATEGORIES = [
  { id: "barber",  label: "Barber",          Icon: BarberIcon,  color: "#A6783F", bg: "#F5EBDB" }, // gold-deep / warm cream
  { id: "hair",    label: "Hair Stylist",    Icon: HairIcon,    color: "#8C4F3D", bg: "#F4E4DD" }, // terracotta / blush
  { id: "braids",  label: "Braids & Locs",   Icon: BraidsIcon,  color: "#5A3A4A", bg: "#EBDDE5" }, // plum / mauve
  { id: "nails",   label: "Nail Tech",       Icon: NailsIcon,   color: "#B85C7A", bg: "#F7E3E8" }, // rose / soft pink
  { id: "lashes",  label: "Lashes & Brows",  Icon: LashesIcon,  color: "#3F4A5A", bg: "#E0E5EC" }, // slate / mist
  { id: "makeup",  label: "Makeup Artist",   Icon: MakeupIcon,  color: "#9C2845", bg: "#F4DCE2" }, // berry / pink
];

const SUBURBS = [
  "Hatfield", "Brooklyn", "Menlyn", "Centurion", "Mamelodi",
  "Atteridgeville", "Sunnyside", "Arcadia", "Garsfontein", "Lynnwood",
  "Pretoria CBD", "Soshanguve", "Waterkloof", "Faerie Glen"
];

const SEED_TECHS = [
  {
    id: "t1", name: "Thabo Mokoena", category: "barber", suburb: "Hatfield",
    bio: "Master barber with 8 years of experience. Specialising in fades, line-ups, and beard sculpting. Walk-ins welcome.",
    avatar: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20200%20200%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22bg-t1%22%20cx%3D%2250%25%22%20cy%3D%2240%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%232A1F1A%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%232A1F1A%22%20stop-opacity%3D%221%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22url%28%23bg-t1%29%22%2F%3E%3Cpath%20d%3D%22M30%2C200%20Q30%2C150%2070%2C140%20L130%2C140%20Q170%2C150%20170%2C200%20Z%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M50%2C200%20Q50%2C160%2080%2C150%20L120%2C150%20Q150%2C160%20150%2C200%20Z%22%20fill%3D%22%231A1614%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22125%22%20width%3D%2224%22%20height%3D%2220%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M85%2C140%20Q100%2C148%20115%2C140%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.5%22%20fill%3D%22none%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2290%22%20rx%3D%2240%22%20ry%3D%2248%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M62%2C75%20Q60%2C55%20100%2C48%20Q140%2C55%20138%2C75%20Q138%2C72%20100%2C68%20Q62%2C72%2062%2C75%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M62%2C75%20Q70%2C73%20100%2C72%20Q130%2C73%20138%2C75%20L138%2C82%20Q100%2C80%2062%2C82%20Z%22%20fill%3D%22%231A1614%22%20opacity%3D%220.4%22%2F%3E%3Cellipse%20cx%3D%2284%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%22116%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%2284%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22116%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M78%2C86%20Q84%2C84%2090%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M110%2C86%20Q116%2C84%20122%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M100%2C98%20Q98%2C108%20100%2C112%20Q102%2C113%20104%2C112%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.6%22%20fill%3D%22none%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M93%2C118%20Q100%2C116%20107%2C118%22%20stroke%3D%22%237A3540%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M70%2C108%20Q72%2C128%2085%2C135%20Q100%2C140%20115%2C135%20Q128%2C128%20130%2C108%20Q120%2C118%20100%2C118%20Q80%2C118%2070%2C108%20Z%22%20fill%3D%22%230A0808%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M93%2C118%20Q100%2C116%20107%2C118%22%20stroke%3D%22%235A3530%22%20stroke-width%3D%221%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E",
    cover: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28840.0%2C90.0%29%20rotate%2815%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%2260%22%20height%3D%22350%22%20fill%3D%22%23F2EBE0%22%20rx%3D%2230%22%2F%3E%20%3Cpath%20d%3D%22M0%2C40%20L60%2C80%20M0%2C90%20L60%2C130%20M0%2C140%20L60%2C180%20M0%2C190%20L60%2C230%20M0%2C240%20L60%2C280%20M0%2C290%20L60%2C330%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%2214%22%20opacity%3D%220.9%22%2F%3E%20%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%28144.0%2C300.0%29%20scale%282.2%29%22%20opacity%3D%220.85%22%3E%20%3Ccircle%20cx%3D%2220%22%20cy%3D%2260%22%20r%3D%2214%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%20%3Ccircle%20cx%3D%2250%22%20cy%3D%2260%22%20r%3D%2214%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%20%3Cline%20x1%3D%2228%22%20y1%3D%2250%22%20x2%3D%22120%22%20y2%3D%220%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%20%3Cline%20x1%3D%2242%22%20y1%3D%2250%22%20x2%3D%22120%22%20y2%3D%220%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2296.0%22%20y%3D%22552.0%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%20opacity%3D%220.7%22%3E%E2%80%94%20precision%20%C2%B7%20craft%20%C2%B7%20style%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    portfolio: [
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g54%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g54%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22110%22%20fill%3D%22%238B5E3C%22%2F%3E%3Crect%20x%3D%22-110%22%20y%3D%22-130%22%20width%3D%22220%22%20height%3D%2250%22%20fill%3D%22%231A1614%22%2F%3E%3Cline%20x1%3D%22-110%22%20y1%3D%22-80%22%20x2%3D%22110%22%20y2%3D%22-80%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22100%22%20r%3D%22130%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Eline%20up%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g55%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g55%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22100%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M-100%2C-50%20Q-100%2C-130%200%2C-150%20Q100%2C-130%20100%2C-50%20L100%2C-90%20Q60%2C-100%200%2C-100%20Q-60%2C-100%20-100%2C-90%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%2280%22%20r%3D%22120%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Etaper%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g56%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g56%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22105%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M-105%2C-50%20Q-100%2C-160%200%2C-160%20Q100%2C-160%20105%2C-50%20L105%2C-100%20Q105%2C-105%200%2C-105%20Q-105%2C-105%20-105%2C-100%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%2290%22%20r%3D%22125%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Eskin%20fade%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g57%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g57%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22105%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M-105%2C-50%20Q-100%2C-160%200%2C-160%20Q100%2C-160%20105%2C-50%20L105%2C-100%20Q105%2C-105%200%2C-105%20Q-105%2C-105%20-105%2C-100%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%2290%22%20r%3D%22125%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Eskin%20fade%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    ],
    services: [
      { name: "Skin Fade", price: 180, duration: 45 },
      { name: "Beard Trim", price: 120, duration: 30 },
      { name: "Full Cut + Beard", price: 280, duration: 60 },
      { name: "Hair Design", price: 220, duration: 60 },
    ],
    hours: "Mon-Sat 8am - 7pm",
    phone: "+27 82 123 4567",
    instagram: "@thabocuts",
    yearsExperience: 8, verified: true, featured: true,
    rating: 4.9, reviewCount: 187,
    reviews: [
      { id: "r1", customer: "Sipho M.", rating: 5, date: "2026-04-22", text: "Best fade in Hatfield, hands down. Always on time and professional." },
      { id: "r2", customer: "Karabo N.", rating: 5, date: "2026-04-18", text: "Took my son for his first proper haircut — Thabo was amazing with him." },
      { id: "r3", customer: "Lebo K.", rating: 4, date: "2026-04-10", text: "Solid cut. The shop has a great vibe." },
    ],
  },
  {
    id: "t2", name: "Lerato Dlamini", category: "braids", suburb: "Menlyn",
    bio: "Braid artist passionate about protective styles. Knotless braids, faux locs, cornrows, and feed-ins. Quality hair included.",
    avatar: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20200%20200%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22bg-t2%22%20cx%3D%2250%25%22%20cy%3D%2240%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%238C4F3D%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%238C4F3D%22%20stop-opacity%3D%221%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22url%28%23bg-t2%29%22%2F%3E%3Cpath%20d%3D%22M30%2C200%20Q30%2C150%2070%2C140%20L130%2C140%20Q170%2C150%20170%2C200%20Z%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M50%2C200%20Q50%2C160%2080%2C150%20L120%2C150%20Q150%2C160%20150%2C200%20Z%22%20fill%3D%22%231A1614%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22125%22%20width%3D%2224%22%20height%3D%2220%22%20fill%3D%22%235A3520%22%2F%3E%3Cpath%20d%3D%22M85%2C140%20Q100%2C148%20115%2C140%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.5%22%20fill%3D%22none%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2290%22%20rx%3D%2242%22%20ry%3D%2250%22%20fill%3D%22%235A3520%22%2F%3E%3Cpath%20d%3D%22M58%2C75%20Q55%2C42%20100%2C38%20Q145%2C42%20142%2C75%20Q142%2C72%20100%2C68%20Q58%2C72%2058%2C75%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M60%2C75%20Q62%2C120%2060%2C170%20Q58%2C190%2060%2C200%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%22195%22%20r%3D%222.5%22%20fill%3D%22%23E8C896%22%2F%3E%3Cpath%20d%3D%22M76%2C75%20Q78%2C120%2076%2C170%20Q74%2C190%2076%2C200%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Ccircle%20cx%3D%2276%22%20cy%3D%22195%22%20r%3D%222.5%22%20fill%3D%22%23E8C896%22%2F%3E%3Cpath%20d%3D%22M92%2C75%20Q94%2C120%2092%2C170%20Q90%2C190%2092%2C200%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Ccircle%20cx%3D%2292%22%20cy%3D%22195%22%20r%3D%222.5%22%20fill%3D%22%23E8C896%22%2F%3E%3Cpath%20d%3D%22M108%2C75%20Q110%2C120%20108%2C170%20Q106%2C190%20108%2C200%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Ccircle%20cx%3D%22108%22%20cy%3D%22195%22%20r%3D%222.5%22%20fill%3D%22%23E8C896%22%2F%3E%3Cpath%20d%3D%22M124%2C75%20Q126%2C120%20124%2C170%20Q122%2C190%20124%2C200%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Ccircle%20cx%3D%22124%22%20cy%3D%22195%22%20r%3D%222.5%22%20fill%3D%22%23E8C896%22%2F%3E%3Cpath%20d%3D%22M140%2C75%20Q142%2C120%20140%2C170%20Q138%2C190%20140%2C200%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Ccircle%20cx%3D%22140%22%20cy%3D%22195%22%20r%3D%222.5%22%20fill%3D%22%23E8C896%22%2F%3E%3Cpath%20d%3D%22M58%2C90%20Q50%2C130%2055%2C180%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%224%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M142%2C90%20Q150%2C130%20145%2C180%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%224%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cellipse%20cx%3D%2284%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%22116%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%2284%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22116%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M78%2C86%20Q84%2C84%2090%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M110%2C86%20Q116%2C84%20122%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M100%2C98%20Q98%2C108%20100%2C112%20Q102%2C113%20104%2C112%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.6%22%20fill%3D%22none%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M92%2C118%20Q96%2C115%20100%2C116%20Q104%2C115%20108%2C118%20Q104%2C122%20100%2C122%20Q96%2C122%2092%2C118%20Z%22%20fill%3D%22%23A04050%22%20opacity%3D%220.85%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%22100%22%20r%3D%222%22%20fill%3D%22%23E8C896%22%2F%3E%3Ccircle%20cx%3D%22140%22%20cy%3D%22100%22%20r%3D%222%22%20fill%3D%22%23E8C896%22%2F%3E%3C%2Fsvg%3E",
    cover: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%238C4F3D%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%235A2F20%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg%29%22%2F%3E%20%3Cg%20stroke%3D%22%23E8C896%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20opacity%3D%220.6%22%3E%3Cpath%20d%3D%22M50%2C0%20Q80%2C180.0%2050%2C300.0%20T50%2C600%22%20%2F%3E%3Cpath%20d%3D%22M120%2C0%20Q150%2C180.0%20120%2C300.0%20T120%2C600%22%20%2F%3E%3Cpath%20d%3D%22M190%2C0%20Q220%2C180.0%20190%2C300.0%20T190%2C600%22%20%2F%3E%3Cpath%20d%3D%22M260%2C0%20Q290%2C180.0%20260%2C300.0%20T260%2C600%22%20%2F%3E%3Cpath%20d%3D%22M330%2C0%20Q360%2C180.0%20330%2C300.0%20T330%2C600%22%20%2F%3E%3Cpath%20d%3D%22M400%2C0%20Q430%2C180.0%20400%2C300.0%20T400%2C600%22%20%2F%3E%3Cpath%20d%3D%22M470%2C0%20Q500%2C180.0%20470%2C300.0%20T470%2C600%22%20%2F%3E%3Cpath%20d%3D%22M540%2C0%20Q570%2C180.0%20540%2C300.0%20T540%2C600%22%20%2F%3E%3Cpath%20d%3D%22M610%2C0%20Q640%2C180.0%20610%2C300.0%20T610%2C600%22%20%2F%3E%3Cpath%20d%3D%22M680%2C0%20Q710%2C180.0%20680%2C300.0%20T680%2C600%22%20%2F%3E%3Cpath%20d%3D%22M750%2C0%20Q780%2C180.0%20750%2C300.0%20T750%2C600%22%20%2F%3E%3Cpath%20d%3D%22M820%2C0%20Q850%2C180.0%20820%2C300.0%20T820%2C600%22%20%2F%3E%3Cpath%20d%3D%22M890%2C0%20Q920%2C180.0%20890%2C300.0%20T890%2C600%22%20%2F%3E%3Cpath%20d%3D%22M960%2C0%20Q990%2C180.0%20960%2C300.0%20T960%2C600%22%20%2F%3E%3Cpath%20d%3D%22M1030%2C0%20Q1060%2C180.0%201030%2C300.0%20T1030%2C600%22%20%2F%3E%3Cpath%20d%3D%22M1100%2C0%20Q1130%2C180.0%201100%2C300.0%20T1100%2C600%22%20%2F%3E%3Cpath%20d%3D%22M1170%2C0%20Q1200%2C180.0%201170%2C300.0%20T1170%2C600%22%20%2F%3E%3C%2Fg%3E%20%3Cg%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.85%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%22100%22%20r%3D%224%22%2F%3E%3Ccircle%20cx%3D%22130%22%20cy%3D%22160%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22210%22%20cy%3D%22220%22%20r%3D%226%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22280%22%20r%3D%224%22%2F%3E%3Ccircle%20cx%3D%22340%22%20cy%3D%22100%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22420%22%20cy%3D%22160%22%20r%3D%226%22%2F%3E%3Ccircle%20cx%3D%22470%22%20cy%3D%22220%22%20r%3D%224%22%2F%3E%3Ccircle%20cx%3D%22550%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22630%22%20cy%3D%22100%22%20r%3D%226%22%2F%3E%3Ccircle%20cx%3D%22680%22%20cy%3D%22160%22%20r%3D%224%22%2F%3E%3Ccircle%20cx%3D%22760%22%20cy%3D%22220%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22840%22%20cy%3D%22280%22%20r%3D%226%22%2F%3E%3Ccircle%20cx%3D%22890%22%20cy%3D%22100%22%20r%3D%224%22%2F%3E%3Ccircle%20cx%3D%22970%22%20cy%3D%22160%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%221050%22%20cy%3D%22220%22%20r%3D%226%22%2F%3E%3Ccircle%20cx%3D%221100%22%20cy%3D%22280%22%20r%3D%224%22%2F%3E%3Ccircle%20cx%3D%221180%22%20cy%3D%22100%22%20r%3D%225%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%22600.0%22%20y%3D%22300.0%22%20text-anchor%3D%22middle%22%20font-family%3D%22serif%22%20font-size%3D%2260%22%20fill%3D%22%23F2EBE0%22%20font-style%3D%22italic%22%20opacity%3D%220.85%22%3Ebraids%20%26amp%3B%20locs%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    portfolio: [
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg62%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%238C4F3D%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235A2F20%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg62%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C250%29%22%3E%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2290%22%20fill%3D%22%235A3520%22%2F%3E%20%3Cg%20stroke%3D%22%235A2F20%22%20stroke-width%3D%226%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%3E%3Cpath%20d%3D%22M-80%2C-60%20Q-75%2C150%20-85%2C300%22%2F%3E%3Cpath%20d%3D%22M-60%2C-60%20Q-55%2C150%20-65%2C300%22%2F%3E%3Cpath%20d%3D%22M-40%2C-60%20Q-35%2C150%20-45%2C300%22%2F%3E%3Cpath%20d%3D%22M-20%2C-60%20Q-15%2C150%20-25%2C300%22%2F%3E%3Cpath%20d%3D%22M0%2C-60%20Q5%2C150%20-5%2C300%22%2F%3E%3Cpath%20d%3D%22M20%2C-60%20Q25%2C150%2015%2C300%22%2F%3E%3Cpath%20d%3D%22M40%2C-60%20Q45%2C150%2035%2C300%22%2F%3E%3Cpath%20d%3D%22M60%2C-60%20Q65%2C150%2055%2C300%22%2F%3E%3Cpath%20d%3D%22M80%2C-60%20Q85%2C150%2075%2C300%22%2F%3E%3C%2Fg%3E%20%3Cg%20fill%3D%22%23E8C896%22%3E%3Ccircle%20cx%3D%22-85%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-65%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-45%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-25%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-5%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2235%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2255%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%3Eknotless%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg63%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%238C4F3D%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235A2F20%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg63%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C250%29%22%3E%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2290%22%20fill%3D%22%235A3520%22%2F%3E%20%3Cg%20stroke%3D%22%235A2F20%22%20stroke-width%3D%226%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%3E%3Cpath%20d%3D%22M-80%2C-60%20Q-75%2C150%20-85%2C300%22%2F%3E%3Cpath%20d%3D%22M-60%2C-60%20Q-55%2C150%20-65%2C300%22%2F%3E%3Cpath%20d%3D%22M-40%2C-60%20Q-35%2C150%20-45%2C300%22%2F%3E%3Cpath%20d%3D%22M-20%2C-60%20Q-15%2C150%20-25%2C300%22%2F%3E%3Cpath%20d%3D%22M0%2C-60%20Q5%2C150%20-5%2C300%22%2F%3E%3Cpath%20d%3D%22M20%2C-60%20Q25%2C150%2015%2C300%22%2F%3E%3Cpath%20d%3D%22M40%2C-60%20Q45%2C150%2035%2C300%22%2F%3E%3Cpath%20d%3D%22M60%2C-60%20Q65%2C150%2055%2C300%22%2F%3E%3Cpath%20d%3D%22M80%2C-60%20Q85%2C150%2075%2C300%22%2F%3E%3C%2Fg%3E%20%3Cg%20fill%3D%22%23E8C896%22%3E%3Ccircle%20cx%3D%22-85%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-65%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-45%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-25%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-5%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2235%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2255%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%3Ebox%20braids%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg64%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%238C4F3D%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235A2F20%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg64%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C250%29%22%3E%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2290%22%20fill%3D%22%235A3520%22%2F%3E%20%3Cg%20stroke%3D%22%235A2F20%22%20stroke-width%3D%226%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%3E%3Cpath%20d%3D%22M-80%2C-60%20Q-75%2C150%20-85%2C300%22%2F%3E%3Cpath%20d%3D%22M-60%2C-60%20Q-55%2C150%20-65%2C300%22%2F%3E%3Cpath%20d%3D%22M-40%2C-60%20Q-35%2C150%20-45%2C300%22%2F%3E%3Cpath%20d%3D%22M-20%2C-60%20Q-15%2C150%20-25%2C300%22%2F%3E%3Cpath%20d%3D%22M0%2C-60%20Q5%2C150%20-5%2C300%22%2F%3E%3Cpath%20d%3D%22M20%2C-60%20Q25%2C150%2015%2C300%22%2F%3E%3Cpath%20d%3D%22M40%2C-60%20Q45%2C150%2035%2C300%22%2F%3E%3Cpath%20d%3D%22M60%2C-60%20Q65%2C150%2055%2C300%22%2F%3E%3Cpath%20d%3D%22M80%2C-60%20Q85%2C150%2075%2C300%22%2F%3E%3C%2Fg%3E%20%3Cg%20fill%3D%22%23E8C896%22%3E%3Ccircle%20cx%3D%22-85%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-65%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-45%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-25%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-5%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2235%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2255%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%3Efulani%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg65%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%238C4F3D%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235A2F20%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg65%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C250%29%22%3E%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2290%22%20fill%3D%22%235A3520%22%2F%3E%20%3Cg%20stroke%3D%22%235A2F20%22%20stroke-width%3D%226%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%3E%3Cpath%20d%3D%22M-80%2C-60%20Q-75%2C150%20-85%2C300%22%2F%3E%3Cpath%20d%3D%22M-60%2C-60%20Q-55%2C150%20-65%2C300%22%2F%3E%3Cpath%20d%3D%22M-40%2C-60%20Q-35%2C150%20-45%2C300%22%2F%3E%3Cpath%20d%3D%22M-20%2C-60%20Q-15%2C150%20-25%2C300%22%2F%3E%3Cpath%20d%3D%22M0%2C-60%20Q5%2C150%20-5%2C300%22%2F%3E%3Cpath%20d%3D%22M20%2C-60%20Q25%2C150%2015%2C300%22%2F%3E%3Cpath%20d%3D%22M40%2C-60%20Q45%2C150%2035%2C300%22%2F%3E%3Cpath%20d%3D%22M60%2C-60%20Q65%2C150%2055%2C300%22%2F%3E%3Cpath%20d%3D%22M80%2C-60%20Q85%2C150%2075%2C300%22%2F%3E%3C%2Fg%3E%20%3Cg%20fill%3D%22%23E8C896%22%3E%3Ccircle%20cx%3D%22-85%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-65%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-45%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-25%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%22-5%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2235%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2255%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%22280%22%20r%3D%225%22%2F%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%3Ebox%20braids%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    ],
    services: [
      { name: "Knotless Braids (Medium)", price: 850, duration: 240 },
      { name: "Faux Locs", price: 1200, duration: 300 },
      { name: "Cornrows", price: 350, duration: 90 },
      { name: "Feed-in Braids", price: 600, duration: 180 },
    ],
    hours: "Tue-Sun 9am - 8pm",
    phone: "+27 73 456 7890",
    instagram: "@leratobraids",
    yearsExperience: 6, verified: true, featured: true,
    rating: 4.8, reviewCount: 142,
    reviews: [
      { id: "r1", customer: "Ayanda Z.", rating: 5, date: "2026-04-20", text: "Lerato is gentle and her braids last forever. Will only go to her now." },
      { id: "r2", customer: "Naledi P.", rating: 5, date: "2026-04-12", text: "Beautiful work, fair prices. Booking again next month." },
    ],
  },
  {
    id: "t3", name: "Zanele Khumalo", category: "nails", suburb: "Brooklyn",
    bio: "Certified nail technician. Acrylic, gel, BIAP, and intricate nail art. Hygienic, premium products only.",
    avatar: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20200%20200%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22bg-t3%22%20cx%3D%2250%25%22%20cy%3D%2240%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%234A5A3E%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%234A5A3E%22%20stop-opacity%3D%221%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22url%28%23bg-t3%29%22%2F%3E%3Cpath%20d%3D%22M30%2C200%20Q30%2C150%2070%2C140%20L130%2C140%20Q170%2C150%20170%2C200%20Z%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M50%2C200%20Q50%2C160%2080%2C150%20L120%2C150%20Q150%2C160%20150%2C200%20Z%22%20fill%3D%22%231A1614%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22125%22%20width%3D%2224%22%20height%3D%2220%22%20fill%3D%22%23A67855%22%2F%3E%3Cpath%20d%3D%22M85%2C140%20Q100%2C148%20115%2C140%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.5%22%20fill%3D%22none%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2290%22%20rx%3D%2242%22%20ry%3D%2250%22%20fill%3D%22%23A67855%22%2F%3E%3Cpath%20d%3D%22M58%2C75%20Q55%2C40%20100%2C38%20Q145%2C40%20142%2C75%20L155%2C140%20Q150%2C170%20130%2C180%20L70%2C180%20Q50%2C170%2045%2C140%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2290%22%20rx%3D%2238%22%20ry%3D%2246%22%20fill%3D%22%23A67855%22%2F%3E%3Cellipse%20cx%3D%2284%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%22116%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%2284%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22116%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M78%2C86%20Q84%2C84%2090%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M110%2C86%20Q116%2C84%20122%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M100%2C98%20Q98%2C108%20100%2C112%20Q102%2C113%20104%2C112%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.6%22%20fill%3D%22none%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M92%2C118%20Q96%2C115%20100%2C116%20Q104%2C115%20108%2C118%20Q104%2C122%20100%2C122%20Q96%2C122%2092%2C118%20Z%22%20fill%3D%22%23A04050%22%20opacity%3D%220.85%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%22100%22%20r%3D%222%22%20fill%3D%22%23E8C896%22%2F%3E%3Ccircle%20cx%3D%22140%22%20cy%3D%22100%22%20r%3D%222%22%20fill%3D%22%23E8C896%22%2F%3E%3C%2Fsvg%3E",
    cover: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%234A5A3E%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%232F3A28%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28120.0%2C150.0%29%22%3E%3Cg%20transform%3D%22translate%280%2C0%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%2240%22%20width%3D%2260%22%20height%3D%2280%22%20rx%3D%226%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.9%22%2F%3E%20%3Crect%20x%3D%2215%22%20y%3D%220%22%20width%3D%2230%22%20height%3D%2250%22%20rx%3D%224%22%20fill%3D%22%232F3A28%22%2F%3E%20%3Crect%20x%3D%2220%22%20y%3D%220%22%20width%3D%2220%22%20height%3D%2220%22%20rx%3D%222%22%20fill%3D%22%23E8C896%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28120%2C30%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%2240%22%20width%3D%2260%22%20height%3D%2280%22%20rx%3D%226%22%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.9%22%2F%3E%20%3Crect%20x%3D%2215%22%20y%3D%220%22%20width%3D%2230%22%20height%3D%2250%22%20rx%3D%224%22%20fill%3D%22%232F3A28%22%2F%3E%20%3Crect%20x%3D%2220%22%20y%3D%220%22%20width%3D%2220%22%20height%3D%2220%22%20rx%3D%222%22%20fill%3D%22%23E8C896%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28240%2C0%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%2240%22%20width%3D%2260%22%20height%3D%2280%22%20rx%3D%226%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.9%22%2F%3E%20%3Crect%20x%3D%2215%22%20y%3D%220%22%20width%3D%2230%22%20height%3D%2250%22%20rx%3D%224%22%20fill%3D%22%232F3A28%22%2F%3E%20%3Crect%20x%3D%2220%22%20y%3D%220%22%20width%3D%2220%22%20height%3D%2220%22%20rx%3D%222%22%20fill%3D%22%23E8C896%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28360%2C30%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%2240%22%20width%3D%2260%22%20height%3D%2280%22%20rx%3D%226%22%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.9%22%2F%3E%20%3Crect%20x%3D%2215%22%20y%3D%220%22%20width%3D%2230%22%20height%3D%2250%22%20rx%3D%224%22%20fill%3D%22%232F3A28%22%2F%3E%20%3Crect%20x%3D%2220%22%20y%3D%220%22%20width%3D%2220%22%20height%3D%2220%22%20rx%3D%222%22%20fill%3D%22%23E8C896%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28480%2C0%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%2240%22%20width%3D%2260%22%20height%3D%2280%22%20rx%3D%226%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.9%22%2F%3E%20%3Crect%20x%3D%2215%22%20y%3D%220%22%20width%3D%2230%22%20height%3D%2250%22%20rx%3D%224%22%20fill%3D%22%232F3A28%22%2F%3E%20%3Crect%20x%3D%2220%22%20y%3D%220%22%20width%3D%2220%22%20height%3D%2220%22%20rx%3D%222%22%20fill%3D%22%23E8C896%22%2F%3E%20%3C%2Fg%3E%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%28780.0%2C120.0%29%22%20opacity%3D%220.7%22%3E%20%3Cpath%20d%3D%22M50%2C200%20Q40%2C100%2060%2C80%20Q80%2C60%20100%2C80%20L100%2C40%20Q105%2C20%20115%2C20%20Q125%2C20%20130%2C40%20L130%2C70%20Q140%2C50%20155%2C50%20Q170%2C50%20175%2C70%20L180%2C90%20Q195%2C75%20210%2C80%20Q225%2C85%20225%2C100%20L230%2C180%20Q235%2C260%20200%2C300%20L80%2C300%20Q40%2C290%2050%2C200%20Z%22%20fill%3D%22%238B5E3C%22%2F%3E%20%3Cg%20fill%3D%22%23E8C896%22%3E%20%3Cellipse%20cx%3D%22100%22%20cy%3D%2235%22%20rx%3D%228%22%20ry%3D%2210%22%2F%3E%20%3Cellipse%20cx%3D%22130%22%20cy%3D%2222%22%20rx%3D%228%22%20ry%3D%2210%22%2F%3E%20%3Cellipse%20cx%3D%22160%22%20cy%3D%2238%22%20rx%3D%228%22%20ry%3D%2210%22%2F%3E%20%3Cellipse%20cx%3D%22195%22%20cy%3D%2255%22%20rx%3D%228%22%20ry%3D%2210%22%2F%3E%20%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%22600.0%22%20y%3D%22552.0%22%20text-anchor%3D%22middle%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%20opacity%3D%220.8%22%3E%E2%80%94%20polished%20to%20perfection%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    portfolio: [
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg52%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%234A5A3E%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%232F3A28%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg52%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C350%29%22%3E%20%3Cg%20fill%3D%22%238B5E3C%22%3E%20%3Crect%20x%3D%22-180%22%20y%3D%220%22%20width%3D%22360%22%20height%3D%22200%22%20rx%3D%2220%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28-130%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23E8C896%22%3E%3Cpath%20d%3D%22M-25%2C-90%20L25%2C-90%20L15%2C30%20L-15%2C30%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%28-65%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23E8C896%22%3E%3Cpath%20d%3D%22M-25%2C-90%20L25%2C-90%20L15%2C30%20L-15%2C30%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%280%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23E8C896%22%3E%3Cpath%20d%3D%22M-25%2C-90%20L25%2C-90%20L15%2C30%20L-15%2C30%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%2865%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23E8C896%22%3E%3Cpath%20d%3D%22M-25%2C-90%20L25%2C-90%20L15%2C30%20L-15%2C30%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%28130%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23E8C896%22%3E%3Cpath%20d%3D%22M-25%2C-90%20L25%2C-90%20L15%2C30%20L-15%2C30%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%3Estiletto%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg53%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%234A5A3E%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%232F3A28%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg53%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C350%29%22%3E%20%3Cg%20fill%3D%22%238B5E3C%22%3E%20%3Crect%20x%3D%22-180%22%20y%3D%220%22%20width%3D%22360%22%20height%3D%22200%22%20rx%3D%2220%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28-130%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23F2EBE0%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-30%22%20rx%3D%2228%22%20ry%3D%2250%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22white%22%3E%3Cpath%20d%3D%22M-28%2C-40%20L28%2C-40%20L28%2C-80%20Q0%2C-90%20-28%2C-80%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%28-65%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23F2EBE0%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-30%22%20rx%3D%2228%22%20ry%3D%2250%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22white%22%3E%3Cpath%20d%3D%22M-28%2C-40%20L28%2C-40%20L28%2C-80%20Q0%2C-90%20-28%2C-80%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%280%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23F2EBE0%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-30%22%20rx%3D%2228%22%20ry%3D%2250%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22white%22%3E%3Cpath%20d%3D%22M-28%2C-40%20L28%2C-40%20L28%2C-80%20Q0%2C-90%20-28%2C-80%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%2865%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23F2EBE0%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-30%22%20rx%3D%2228%22%20ry%3D%2250%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22white%22%3E%3Cpath%20d%3D%22M-28%2C-40%20L28%2C-40%20L28%2C-80%20Q0%2C-90%20-28%2C-80%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%28130%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23F2EBE0%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-30%22%20rx%3D%2228%22%20ry%3D%2250%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22white%22%3E%3Cpath%20d%3D%22M-28%2C-40%20L28%2C-40%20L28%2C-80%20Q0%2C-90%20-28%2C-80%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%3Efrench%20tips%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg54%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%234A5A3E%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%232F3A28%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg54%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C350%29%22%3E%20%3Cg%20fill%3D%22%238B5E3C%22%3E%20%3Crect%20x%3D%22-180%22%20y%3D%220%22%20width%3D%22360%22%20height%3D%22200%22%20rx%3D%2220%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28-130%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23E8C896%22%3E%3Cpath%20d%3D%22M-25%2C-90%20L25%2C-90%20L15%2C30%20L-15%2C30%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%28-65%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23E8C896%22%3E%3Cpath%20d%3D%22M-25%2C-90%20L25%2C-90%20L15%2C30%20L-15%2C30%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%280%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23E8C896%22%3E%3Cpath%20d%3D%22M-25%2C-90%20L25%2C-90%20L15%2C30%20L-15%2C30%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%2865%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23E8C896%22%3E%3Cpath%20d%3D%22M-25%2C-90%20L25%2C-90%20L15%2C30%20L-15%2C30%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%28130%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22%23E8C896%22%3E%3Cpath%20d%3D%22M-25%2C-90%20L25%2C-90%20L15%2C30%20L-15%2C30%20Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%3Estiletto%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg55%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%234A5A3E%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%232F3A28%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg55%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C350%29%22%3E%20%3Cg%20fill%3D%22%238B5E3C%22%3E%20%3Crect%20x%3D%22-180%22%20y%3D%220%22%20width%3D%22360%22%20height%3D%22200%22%20rx%3D%2220%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28-130%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22silver%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-30%22%20rx%3D%2228%22%20ry%3D%2250%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23E8C896%22%20opacity%3D%220.6%22%3E%3Cellipse%20cx%3D%22-10%22%20cy%3D%22-50%22%20rx%3D%228%22%20ry%3D%2220%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%28-65%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22silver%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-30%22%20rx%3D%2228%22%20ry%3D%2250%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23E8C896%22%20opacity%3D%220.6%22%3E%3Cellipse%20cx%3D%22-10%22%20cy%3D%22-50%22%20rx%3D%228%22%20ry%3D%2220%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%280%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22silver%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-30%22%20rx%3D%2228%22%20ry%3D%2250%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23E8C896%22%20opacity%3D%220.6%22%3E%3Cellipse%20cx%3D%22-10%22%20cy%3D%22-50%22%20rx%3D%228%22%20ry%3D%2220%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%2865%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22silver%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-30%22%20rx%3D%2228%22%20ry%3D%2250%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23E8C896%22%20opacity%3D%220.6%22%3E%3Cellipse%20cx%3D%22-10%22%20cy%3D%22-50%22%20rx%3D%228%22%20ry%3D%2220%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate%28130%2C-30%29%22%20fill%3D%22%238B5E3C%22%3E%3Crect%20x%3D%22-22%22%20y%3D%220%22%20width%3D%2244%22%20height%3D%22120%22%20rx%3D%2210%22%2F%3E%3Cg%20fill%3D%22silver%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%22-30%22%20rx%3D%2228%22%20ry%3D%2250%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23E8C896%22%20opacity%3D%220.6%22%3E%3Cellipse%20cx%3D%22-10%22%20cy%3D%22-50%22%20rx%3D%228%22%20ry%3D%2220%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%3Echrome%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    ],
    services: [
      { name: "Gel Overlay", price: 250, duration: 60 },
      { name: "Acrylic Full Set", price: 450, duration: 120 },
      { name: "BIAB", price: 350, duration: 90 },
      { name: "Nail Art (per nail)", price: 50, duration: 15 },
    ],
    hours: "Mon-Sat 9am - 6pm",
    phone: "+27 84 222 1133",
    instagram: "@zanelenails",
    yearsExperience: 5, verified: true, featured: false,
    rating: 4.7, reviewCount: 98,
    reviews: [
      { id: "r1", customer: "Thandi M.", rating: 5, date: "2026-04-25", text: "My nails lasted 4 weeks no chips. Amazing!" },
    ],
  },
  {
    id: "t4", name: "Bongani Sithole", category: "barber", suburb: "Centurion",
    bio: "Modern cuts, classic gents grooming. Hot towel shaves, beard care, kids welcome.",
    avatar: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20200%20200%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22bg-t4%22%20cx%3D%2250%25%22%20cy%3D%2240%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%232A1F1A%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%232A1F1A%22%20stop-opacity%3D%221%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22url%28%23bg-t4%29%22%2F%3E%3Cpath%20d%3D%22M30%2C200%20Q30%2C150%2070%2C140%20L130%2C140%20Q170%2C150%20170%2C200%20Z%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M50%2C200%20Q50%2C160%2080%2C150%20L120%2C150%20Q150%2C160%20150%2C200%20Z%22%20fill%3D%22%231A1614%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22125%22%20width%3D%2224%22%20height%3D%2220%22%20fill%3D%22%237A4F2E%22%2F%3E%3Cpath%20d%3D%22M85%2C140%20Q100%2C148%20115%2C140%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.5%22%20fill%3D%22none%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2290%22%20rx%3D%2240%22%20ry%3D%2248%22%20fill%3D%22%237A4F2E%22%2F%3E%3Cpath%20d%3D%22M55%2C60%20Q40%2C40%2060%2C30%20Q80%2C18%20100%2C22%20Q120%2C18%20140%2C30%20Q160%2C40%20145%2C60%20Q150%2C75%20140%2C80%20Q100%2C68%2060%2C80%20Q50%2C75%2055%2C60%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Cellipse%20cx%3D%2284%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%22116%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%2284%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22116%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M78%2C86%20Q84%2C84%2090%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M110%2C86%20Q116%2C84%20122%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M100%2C98%20Q98%2C108%20100%2C112%20Q102%2C113%20104%2C112%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.6%22%20fill%3D%22none%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M93%2C118%20Q100%2C116%20107%2C118%22%20stroke%3D%22%237A3540%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M70%2C108%20Q72%2C128%2085%2C135%20Q100%2C140%20115%2C135%20Q128%2C128%20130%2C108%20Q120%2C118%20100%2C118%20Q80%2C118%2070%2C108%20Z%22%20fill%3D%22%230A0808%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M93%2C118%20Q100%2C116%20107%2C118%22%20stroke%3D%22%235A3530%22%20stroke-width%3D%221%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E",
    cover: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28840.0%2C90.0%29%20rotate%2815%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%2260%22%20height%3D%22350%22%20fill%3D%22%23F2EBE0%22%20rx%3D%2230%22%2F%3E%20%3Cpath%20d%3D%22M0%2C40%20L60%2C80%20M0%2C90%20L60%2C130%20M0%2C140%20L60%2C180%20M0%2C190%20L60%2C230%20M0%2C240%20L60%2C280%20M0%2C290%20L60%2C330%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%2214%22%20opacity%3D%220.9%22%2F%3E%20%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%28144.0%2C300.0%29%20scale%282.2%29%22%20opacity%3D%220.85%22%3E%20%3Ccircle%20cx%3D%2220%22%20cy%3D%2260%22%20r%3D%2214%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%20%3Ccircle%20cx%3D%2250%22%20cy%3D%2260%22%20r%3D%2214%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%20%3Cline%20x1%3D%2228%22%20y1%3D%2250%22%20x2%3D%22120%22%20y2%3D%220%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%20%3Cline%20x1%3D%2242%22%20y1%3D%2250%22%20x2%3D%22120%22%20y2%3D%220%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2296.0%22%20y%3D%22552.0%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%20opacity%3D%220.7%22%3E%E2%80%94%20precision%20%C2%B7%20craft%20%C2%B7%20style%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    portfolio: [
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g56%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g56%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22105%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M-105%2C-50%20Q-100%2C-160%200%2C-160%20Q100%2C-160%20105%2C-50%20L105%2C-100%20Q105%2C-105%200%2C-105%20Q-105%2C-105%20-105%2C-100%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%2290%22%20r%3D%22125%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Eskin%20fade%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g57%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g57%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22105%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M-105%2C-50%20Q-100%2C-160%200%2C-160%20Q100%2C-160%20105%2C-50%20L105%2C-100%20Q105%2C-105%200%2C-105%20Q-105%2C-105%20-105%2C-100%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%2290%22%20r%3D%22125%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Eskin%20fade%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g58%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g58%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22100%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M-100%2C-50%20Q-100%2C-130%200%2C-150%20Q100%2C-130%20100%2C-50%20L100%2C-90%20Q60%2C-100%200%2C-100%20Q-60%2C-100%20-100%2C-90%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%2280%22%20r%3D%22120%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Etaper%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    ],
    services: [
      { name: "Classic Cut", price: 150, duration: 40 },
      { name: "Hot Towel Shave", price: 180, duration: 45 },
      { name: "Father & Son Combo", price: 250, duration: 75 },
    ],
    hours: "Mon-Sat 7am - 6pm",
    phone: "+27 82 555 0099",
    instagram: "@bongani_cuts",
    yearsExperience: 10, verified: true, featured: false,
    rating: 4.6, reviewCount: 76,
    reviews: [
      { id: "r1", customer: "Mandla T.", rating: 5, date: "2026-04-15", text: "Bongani knows his craft. Always satisfied." },
    ],
  },
  {
    id: "t5", name: "Naledi van Wyk", category: "lashes", suburb: "Waterkloof",
    bio: "Lash extensions, lash lifts, and brow lamination. Certified by London Lash. Cruelty-free products.",
    avatar: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20200%20200%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22bg-t5%22%20cx%3D%2250%25%22%20cy%3D%2240%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%232A1F1A%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%232A1F1A%22%20stop-opacity%3D%221%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22url%28%23bg-t5%29%22%2F%3E%3Cpath%20d%3D%22M30%2C200%20Q30%2C150%2070%2C140%20L130%2C140%20Q170%2C150%20170%2C200%20Z%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M50%2C200%20Q50%2C160%2080%2C150%20L120%2C150%20Q150%2C160%20150%2C200%20Z%22%20fill%3D%22%231A1614%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22125%22%20width%3D%2224%22%20height%3D%2220%22%20fill%3D%22%23A67855%22%2F%3E%3Cpath%20d%3D%22M85%2C140%20Q100%2C148%20115%2C140%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.5%22%20fill%3D%22none%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2290%22%20rx%3D%2242%22%20ry%3D%2250%22%20fill%3D%22%23A67855%22%2F%3E%3Cpath%20d%3D%22M60%2C75%20Q58%2C45%20100%2C42%20Q142%2C45%20140%2C75%20Q140%2C72%20100%2C68%20Q60%2C72%2060%2C75%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M138%2C75%20Q145%2C90%20148%2C140%20Q145%2C160%20135%2C165%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%226%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M62%2C75%20Q55%2C90%2052%2C140%20Q55%2C160%2065%2C165%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%226%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%2284%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%22116%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%2284%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22116%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M78%2C86%20Q84%2C84%2090%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M110%2C86%20Q116%2C84%20122%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M100%2C98%20Q98%2C108%20100%2C112%20Q102%2C113%20104%2C112%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.6%22%20fill%3D%22none%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M92%2C118%20Q96%2C115%20100%2C116%20Q104%2C115%20108%2C118%20Q104%2C122%20100%2C122%20Q96%2C122%2092%2C118%20Z%22%20fill%3D%22%23A04050%22%20opacity%3D%220.85%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%22100%22%20r%3D%222%22%20fill%3D%22%23C8975B%22%2F%3E%3Ccircle%20cx%3D%22140%22%20cy%3D%22100%22%20r%3D%222%22%20fill%3D%22%23C8975B%22%2F%3E%3C%2Fsvg%3E",
    cover: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3CradialGradient%20id%3D%22bg%22%20cx%3D%2250%25%22%20cy%3D%2250%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233A2520%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23000000%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28600.0%2C300.0%29%22%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22240%22%20ry%3D%2280%22%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.95%22%2F%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%2260%22%20ry%3D%2260%22%20fill%3D%22%231A1614%22%2F%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%2235%22%20ry%3D%2235%22%20fill%3D%22%23000000%22%2F%3E%20%3Ccircle%20cx%3D%22-12%22%20cy%3D%22-12%22%20r%3D%228%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cg%20stroke%3D%22%23000000%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%3E%3Cline%20x1%3D%22-220%22%20y1%3D%22-50%22%20x2%3D%22-240%22%20y2%3D%22-110.0%22%2F%3E%3Cline%20x1%3D%22-198%22%20y1%3D%22-52%22%20x2%3D%22-216%22%20y2%3D%22-113.0%22%2F%3E%3Cline%20x1%3D%22-176%22%20y1%3D%22-54%22%20x2%3D%22-192%22%20y2%3D%22-116.0%22%2F%3E%3Cline%20x1%3D%22-154%22%20y1%3D%22-56%22%20x2%3D%22-168%22%20y2%3D%22-119.0%22%2F%3E%3Cline%20x1%3D%22-132%22%20y1%3D%22-58%22%20x2%3D%22-144%22%20y2%3D%22-122.0%22%2F%3E%3Cline%20x1%3D%22-110%22%20y1%3D%22-60%22%20x2%3D%22-120%22%20y2%3D%22-125.0%22%2F%3E%3Cline%20x1%3D%22-88%22%20y1%3D%22-62%22%20x2%3D%22-96%22%20y2%3D%22-128.0%22%2F%3E%3Cline%20x1%3D%22-66%22%20y1%3D%22-64%22%20x2%3D%22-72%22%20y2%3D%22-131.0%22%2F%3E%3Cline%20x1%3D%22-44%22%20y1%3D%22-66%22%20x2%3D%22-48%22%20y2%3D%22-134.0%22%2F%3E%3Cline%20x1%3D%22-22%22%20y1%3D%22-68%22%20x2%3D%22-24%22%20y2%3D%22-137.0%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22-70%22%20x2%3D%220%22%20y2%3D%22-140.0%22%2F%3E%3Cline%20x1%3D%2222%22%20y1%3D%22-68%22%20x2%3D%2224%22%20y2%3D%22-137.0%22%2F%3E%3Cline%20x1%3D%2244%22%20y1%3D%22-66%22%20x2%3D%2248%22%20y2%3D%22-134.0%22%2F%3E%3Cline%20x1%3D%2266%22%20y1%3D%22-64%22%20x2%3D%2272%22%20y2%3D%22-131.0%22%2F%3E%3Cline%20x1%3D%2288%22%20y1%3D%22-62%22%20x2%3D%2296%22%20y2%3D%22-128.0%22%2F%3E%3Cline%20x1%3D%22110%22%20y1%3D%22-60%22%20x2%3D%22120%22%20y2%3D%22-125.0%22%2F%3E%3Cline%20x1%3D%22132%22%20y1%3D%22-58%22%20x2%3D%22144%22%20y2%3D%22-122.0%22%2F%3E%3Cline%20x1%3D%22154%22%20y1%3D%22-56%22%20x2%3D%22168%22%20y2%3D%22-119.0%22%2F%3E%3Cline%20x1%3D%22176%22%20y1%3D%22-54%22%20x2%3D%22192%22%20y2%3D%22-116.0%22%2F%3E%3Cline%20x1%3D%22198%22%20y1%3D%22-52%22%20x2%3D%22216%22%20y2%3D%22-113.0%22%2F%3E%3Cline%20x1%3D%22220%22%20y1%3D%22-50%22%20x2%3D%22240%22%20y2%3D%22-110.0%22%2F%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%22600.0%22%20y%3D%22510.0%22%20text-anchor%3D%22middle%22%20font-family%3D%22serif%22%20font-size%3D%2224%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Elashes%20%26amp%3B%20brows%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    portfolio: [
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3CradialGradient%20id%3D%22bg6%22%20cx%3D%2250%25%22%20cy%3D%2250%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%233A2520%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23000000%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg6%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22200%22%20ry%3D%2260%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%2250%22%20ry%3D%2250%22%20fill%3D%22%231A1614%22%2F%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%2228%22%20ry%3D%2228%22%20fill%3D%22%23000000%22%2F%3E%20%3Ccircle%20cx%3D%22-10%22%20cy%3D%22-10%22%20r%3D%226%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cg%20stroke%3D%22%23000000%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%3E%3Cline%20x1%3D%22-180%22%20y1%3D%22-26%22%20x2%3D%22-196%22%20y2%3D%22-100.0%22%2F%3E%3Cline%20x1%3D%22-158%22%20y1%3D%22-29%22%20x2%3D%22-172%22%20y2%3D%22-103.75%22%2F%3E%3Cline%20x1%3D%22-136%22%20y1%3D%22-32%22%20x2%3D%22-148%22%20y2%3D%22-107.5%22%2F%3E%3Cline%20x1%3D%22-114%22%20y1%3D%22-35%22%20x2%3D%22-124%22%20y2%3D%22-111.25%22%2F%3E%3Cline%20x1%3D%22-92%22%20y1%3D%22-38%22%20x2%3D%22-100%22%20y2%3D%22-115.0%22%2F%3E%3Cline%20x1%3D%22-70%22%20y1%3D%22-41%22%20x2%3D%22-76%22%20y2%3D%22-118.75%22%2F%3E%3Cline%20x1%3D%22-48%22%20y1%3D%22-44%22%20x2%3D%22-52%22%20y2%3D%22-122.5%22%2F%3E%3Cline%20x1%3D%22-26%22%20y1%3D%22-47%22%20x2%3D%22-28%22%20y2%3D%22-126.25%22%2F%3E%3Cline%20x1%3D%22-4%22%20y1%3D%22-50%22%20x2%3D%22-4%22%20y2%3D%22-130.0%22%2F%3E%3Cline%20x1%3D%2218%22%20y1%3D%22-47%22%20x2%3D%2220%22%20y2%3D%22-126.25%22%2F%3E%3Cline%20x1%3D%2240%22%20y1%3D%22-44%22%20x2%3D%2244%22%20y2%3D%22-122.5%22%2F%3E%3Cline%20x1%3D%2262%22%20y1%3D%22-41%22%20x2%3D%2268%22%20y2%3D%22-118.75%22%2F%3E%3Cline%20x1%3D%2284%22%20y1%3D%22-38%22%20x2%3D%2292%22%20y2%3D%22-115.0%22%2F%3E%3Cline%20x1%3D%22106%22%20y1%3D%22-35%22%20x2%3D%22116%22%20y2%3D%22-111.25%22%2F%3E%3Cline%20x1%3D%22128%22%20y1%3D%22-32%22%20x2%3D%22140%22%20y2%3D%22-107.5%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%22-29%22%20x2%3D%22164%22%20y2%3D%22-103.75%22%2F%3E%3Cline%20x1%3D%22172%22%20y1%3D%22-26%22%20x2%3D%22188%22%20y2%3D%22-100.0%22%2F%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Evolume%20set%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3CradialGradient%20id%3D%22bg7%22%20cx%3D%2250%25%22%20cy%3D%2250%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%233A2520%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23000000%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg7%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22200%22%20ry%3D%2260%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%2250%22%20ry%3D%2250%22%20fill%3D%22%231A1614%22%2F%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%2228%22%20ry%3D%2228%22%20fill%3D%22%23000000%22%2F%3E%20%3Ccircle%20cx%3D%22-10%22%20cy%3D%22-10%22%20r%3D%226%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cg%20stroke%3D%22%23000000%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%3E%3Cline%20x1%3D%22-180%22%20y1%3D%22-26%22%20x2%3D%22-196%22%20y2%3D%22-100.0%22%2F%3E%3Cline%20x1%3D%22-158%22%20y1%3D%22-29%22%20x2%3D%22-172%22%20y2%3D%22-103.75%22%2F%3E%3Cline%20x1%3D%22-136%22%20y1%3D%22-32%22%20x2%3D%22-148%22%20y2%3D%22-107.5%22%2F%3E%3Cline%20x1%3D%22-114%22%20y1%3D%22-35%22%20x2%3D%22-124%22%20y2%3D%22-111.25%22%2F%3E%3Cline%20x1%3D%22-92%22%20y1%3D%22-38%22%20x2%3D%22-100%22%20y2%3D%22-115.0%22%2F%3E%3Cline%20x1%3D%22-70%22%20y1%3D%22-41%22%20x2%3D%22-76%22%20y2%3D%22-118.75%22%2F%3E%3Cline%20x1%3D%22-48%22%20y1%3D%22-44%22%20x2%3D%22-52%22%20y2%3D%22-122.5%22%2F%3E%3Cline%20x1%3D%22-26%22%20y1%3D%22-47%22%20x2%3D%22-28%22%20y2%3D%22-126.25%22%2F%3E%3Cline%20x1%3D%22-4%22%20y1%3D%22-50%22%20x2%3D%22-4%22%20y2%3D%22-130.0%22%2F%3E%3Cline%20x1%3D%2218%22%20y1%3D%22-47%22%20x2%3D%2220%22%20y2%3D%22-126.25%22%2F%3E%3Cline%20x1%3D%2240%22%20y1%3D%22-44%22%20x2%3D%2244%22%20y2%3D%22-122.5%22%2F%3E%3Cline%20x1%3D%2262%22%20y1%3D%22-41%22%20x2%3D%2268%22%20y2%3D%22-118.75%22%2F%3E%3Cline%20x1%3D%2284%22%20y1%3D%22-38%22%20x2%3D%2292%22%20y2%3D%22-115.0%22%2F%3E%3Cline%20x1%3D%22106%22%20y1%3D%22-35%22%20x2%3D%22116%22%20y2%3D%22-111.25%22%2F%3E%3Cline%20x1%3D%22128%22%20y1%3D%22-32%22%20x2%3D%22140%22%20y2%3D%22-107.5%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%22-29%22%20x2%3D%22164%22%20y2%3D%22-103.75%22%2F%3E%3Cline%20x1%3D%22172%22%20y1%3D%22-26%22%20x2%3D%22188%22%20y2%3D%22-100.0%22%2F%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Evolume%20set%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3CradialGradient%20id%3D%22bg8%22%20cx%3D%2250%25%22%20cy%3D%2250%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%233A2520%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23000000%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg8%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22200%22%20ry%3D%2260%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%2250%22%20ry%3D%2250%22%20fill%3D%22%231A1614%22%2F%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%2228%22%20ry%3D%2228%22%20fill%3D%22%23000000%22%2F%3E%20%3Ccircle%20cx%3D%22-10%22%20cy%3D%22-10%22%20r%3D%226%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cg%20stroke%3D%22%23000000%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%3E%3Cline%20x1%3D%22-180%22%20y1%3D%22-26%22%20x2%3D%22-196%22%20y2%3D%22-105.0%22%2F%3E%3Cline%20x1%3D%22-158%22%20y1%3D%22-29%22%20x2%3D%22-172%22%20y2%3D%22-108.75%22%2F%3E%3Cline%20x1%3D%22-136%22%20y1%3D%22-32%22%20x2%3D%22-148%22%20y2%3D%22-112.5%22%2F%3E%3Cline%20x1%3D%22-114%22%20y1%3D%22-35%22%20x2%3D%22-124%22%20y2%3D%22-116.25%22%2F%3E%3Cline%20x1%3D%22-92%22%20y1%3D%22-38%22%20x2%3D%22-100%22%20y2%3D%22-120.0%22%2F%3E%3Cline%20x1%3D%22-70%22%20y1%3D%22-41%22%20x2%3D%22-76%22%20y2%3D%22-123.75%22%2F%3E%3Cline%20x1%3D%22-48%22%20y1%3D%22-44%22%20x2%3D%22-52%22%20y2%3D%22-127.5%22%2F%3E%3Cline%20x1%3D%22-26%22%20y1%3D%22-47%22%20x2%3D%22-28%22%20y2%3D%22-131.25%22%2F%3E%3Cline%20x1%3D%22-4%22%20y1%3D%22-50%22%20x2%3D%22-4%22%20y2%3D%22-135.0%22%2F%3E%3Cline%20x1%3D%2218%22%20y1%3D%22-47%22%20x2%3D%2220%22%20y2%3D%22-131.25%22%2F%3E%3Cline%20x1%3D%2240%22%20y1%3D%22-44%22%20x2%3D%2244%22%20y2%3D%22-127.5%22%2F%3E%3Cline%20x1%3D%2262%22%20y1%3D%22-41%22%20x2%3D%2268%22%20y2%3D%22-123.75%22%2F%3E%3Cline%20x1%3D%2284%22%20y1%3D%22-38%22%20x2%3D%2292%22%20y2%3D%22-120.0%22%2F%3E%3Cline%20x1%3D%22106%22%20y1%3D%22-35%22%20x2%3D%22116%22%20y2%3D%22-116.25%22%2F%3E%3Cline%20x1%3D%22128%22%20y1%3D%22-32%22%20x2%3D%22140%22%20y2%3D%22-112.5%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%22-29%22%20x2%3D%22164%22%20y2%3D%22-108.75%22%2F%3E%3Cline%20x1%3D%22172%22%20y1%3D%22-26%22%20x2%3D%22188%22%20y2%3D%22-105.0%22%2F%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Eclassic%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    ],
    services: [
      { name: "Classic Lashes", price: 480, duration: 120 },
      { name: "Volume Lashes", price: 650, duration: 150 },
      { name: "Lash Lift + Tint", price: 380, duration: 60 },
      { name: "Brow Lamination", price: 320, duration: 45 },
    ],
    hours: "Tue-Sat 10am - 6pm",
    phone: "+27 79 888 4321",
    instagram: "@naledilash",
    yearsExperience: 4, verified: true, featured: true,
    rating: 4.9, reviewCount: 134,
    reviews: [
      { id: "r1", customer: "Refilwe M.", rating: 5, date: "2026-04-23", text: "Naledi is a perfectionist. My lashes look incredible." },
      { id: "r2", customer: "Jessica L.", rating: 5, date: "2026-04-19", text: "Best lash tech in Pretoria, full stop." },
    ],
  },
  {
    id: "t6", name: "Sindi Mabaso", category: "makeup", suburb: "Lynnwood",
    bio: "Bridal & event MUA. 7 years specialising in melanin-rich skin. Travel within Pretoria included for bookings over R1500.",
    avatar: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20200%20200%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22bg-t6%22%20cx%3D%2250%25%22%20cy%3D%2240%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%236A3850%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%236A3850%22%20stop-opacity%3D%221%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22url%28%23bg-t6%29%22%2F%3E%3Cpath%20d%3D%22M30%2C200%20Q30%2C150%2070%2C140%20L130%2C140%20Q170%2C150%20170%2C200%20Z%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M50%2C200%20Q50%2C160%2080%2C150%20L120%2C150%20Q150%2C160%20150%2C200%20Z%22%20fill%3D%22%231A1614%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22125%22%20width%3D%2224%22%20height%3D%2220%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M85%2C140%20Q100%2C148%20115%2C140%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.5%22%20fill%3D%22none%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2290%22%20rx%3D%2242%22%20ry%3D%2250%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M58%2C72%20Q55%2C38%20100%2C35%20Q145%2C38%20142%2C72%20Q150%2C90%20152%2C135%20Q145%2C160%20130%2C170%20L70%2C170%20Q55%2C160%2048%2C135%20Q50%2C90%2058%2C72%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2290%22%20rx%3D%2238%22%20ry%3D%2246%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M55%2C100%20Q50%2C115%2055%2C130%22%20stroke%3D%22%230A0808%22%20stroke-width%3D%222%22%20fill%3D%22none%22%20opacity%3D%220.6%22%2F%3E%3Cpath%20d%3D%22M145%2C100%20Q150%2C115%20145%2C130%22%20stroke%3D%22%230A0808%22%20stroke-width%3D%222%22%20fill%3D%22none%22%20opacity%3D%220.6%22%2F%3E%3Cellipse%20cx%3D%2284%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%22116%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%2284%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22116%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M78%2C86%20Q84%2C84%2090%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M110%2C86%20Q116%2C84%20122%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M100%2C98%20Q98%2C108%20100%2C112%20Q102%2C113%20104%2C112%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.6%22%20fill%3D%22none%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M92%2C118%20Q96%2C115%20100%2C116%20Q104%2C115%20108%2C118%20Q104%2C122%20100%2C122%20Q96%2C122%2092%2C118%20Z%22%20fill%3D%22%23A04050%22%20opacity%3D%220.85%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%22100%22%20r%3D%222%22%20fill%3D%22%23E8C896%22%2F%3E%3Ccircle%20cx%3D%22140%22%20cy%3D%22100%22%20r%3D%222%22%20fill%3D%22%23E8C896%22%2F%3E%3C%2Fsvg%3E",
    cover: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%236A3850%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%233A1A28%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg%29%22%2F%3E%20%3Cg%20transform%3D%22translate%2896.0%2C180.0%29%22%3E%3Cg%20transform%3D%22translate%280%2C0%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%2260%22%20width%3D%2240%22%20height%3D%22120%22%20rx%3D%223%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.9%22%2F%3E%20%3Crect%20x%3D%223%22%20y%3D%2262%22%20width%3D%2234%22%20height%3D%226%22%20fill%3D%22%233A1A28%22%20opacity%3D%220.5%22%2F%3E%20%3Cpath%20d%3D%22M5%2C60%20L20%2C0%20L35%2C60%20Z%22%20fill%3D%22%23C44569%22%20opacity%3D%220.7%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28100%2C15%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%2260%22%20width%3D%2240%22%20height%3D%22120%22%20rx%3D%223%22%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.9%22%2F%3E%20%3Crect%20x%3D%223%22%20y%3D%2262%22%20width%3D%2234%22%20height%3D%226%22%20fill%3D%22%233A1A28%22%20opacity%3D%220.5%22%2F%3E%20%3Cpath%20d%3D%22M5%2C60%20L20%2C0%20L35%2C60%20Z%22%20fill%3D%22%23C44569%22%20opacity%3D%220.75%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28200%2C30%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%2260%22%20width%3D%2240%22%20height%3D%22120%22%20rx%3D%223%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.9%22%2F%3E%20%3Crect%20x%3D%223%22%20y%3D%2262%22%20width%3D%2234%22%20height%3D%226%22%20fill%3D%22%233A1A28%22%20opacity%3D%220.5%22%2F%3E%20%3Cpath%20d%3D%22M5%2C60%20L20%2C0%20L35%2C60%20Z%22%20fill%3D%22%23C44569%22%20opacity%3D%220.7999999999999999%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28300%2C0%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%2260%22%20width%3D%2240%22%20height%3D%22120%22%20rx%3D%223%22%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.9%22%2F%3E%20%3Crect%20x%3D%223%22%20y%3D%2262%22%20width%3D%2234%22%20height%3D%226%22%20fill%3D%22%233A1A28%22%20opacity%3D%220.5%22%2F%3E%20%3Cpath%20d%3D%22M5%2C60%20L20%2C0%20L35%2C60%20Z%22%20fill%3D%22%23C44569%22%20opacity%3D%220.85%22%2F%3E%20%3C%2Fg%3E%3Cg%20transform%3D%22translate%28400%2C15%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%2260%22%20width%3D%2240%22%20height%3D%22120%22%20rx%3D%223%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.9%22%2F%3E%20%3Crect%20x%3D%223%22%20y%3D%2262%22%20width%3D%2234%22%20height%3D%226%22%20fill%3D%22%233A1A28%22%20opacity%3D%220.5%22%2F%3E%20%3Cpath%20d%3D%22M5%2C60%20L20%2C0%20L35%2C60%20Z%22%20fill%3D%22%23C44569%22%20opacity%3D%220.8999999999999999%22%2F%3E%20%3C%2Fg%3E%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%28840.0%2C210.0%29%22%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22120%22%20ry%3D%22160%22%20fill%3D%22%238B5E3C%22%2F%3E%20%3Cellipse%20cx%3D%22-40%22%20cy%3D%22-40%22%20rx%3D%2218%22%20ry%3D%228%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cellipse%20cx%3D%2240%22%20cy%3D%22-40%22%20rx%3D%2218%22%20ry%3D%228%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Ccircle%20cx%3D%22-40%22%20cy%3D%22-40%22%20r%3D%226%22%20fill%3D%22%233A1A28%22%2F%3E%20%3Ccircle%20cx%3D%2240%22%20cy%3D%22-40%22%20r%3D%226%22%20fill%3D%22%233A1A28%22%2F%3E%20%3Cellipse%20cx%3D%22-40%22%20cy%3D%22-55%22%20rx%3D%2222%22%20ry%3D%226%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.4%22%2F%3E%20%3Cellipse%20cx%3D%2240%22%20cy%3D%22-55%22%20rx%3D%2222%22%20ry%3D%226%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.4%22%2F%3E%20%3Cpath%20d%3D%22M-58%2C-65%20Q-40%2C-72%20-22%2C-65%22%20stroke%3D%22%233A1A28%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3Cpath%20d%3D%22M22%2C-65%20Q40%2C-72%2058%2C-65%22%20stroke%3D%22%233A1A28%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3Cpath%20d%3D%22M-25%2C50%20Q-15%2C40%200%2C45%20Q15%2C40%2025%2C50%20Q15%2C60%200%2C58%20Q-15%2C60%20-25%2C50%20Z%22%20fill%3D%22%23C44569%22%2F%3E%20%3Cellipse%20cx%3D%22-65%22%20cy%3D%2220%22%20rx%3D%2220%22%20ry%3D%2214%22%20fill%3D%22%23E89098%22%20opacity%3D%220.5%22%2F%3E%20%3Cellipse%20cx%3D%2265%22%20cy%3D%2220%22%20rx%3D%2220%22%20ry%3D%2214%22%20fill%3D%22%23E89098%22%20opacity%3D%220.5%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%22480.0%22%20y%3D%22552.0%22%20text-anchor%3D%22middle%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%20opacity%3D%220.8%22%3E%E2%80%94%20bridal%20%C2%B7%20editorial%20%C2%B7%20glam%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    portfolio: [
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg1%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236A3850%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233A1A28%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg1%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C280%29%22%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22160%22%20ry%3D%22200%22%20fill%3D%22%238B5E3C%22%2F%3E%20%3Cellipse%20cx%3D%22-50%22%20cy%3D%22-50%22%20rx%3D%2222%22%20ry%3D%2210%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cellipse%20cx%3D%2250%22%20cy%3D%22-50%22%20rx%3D%2222%22%20ry%3D%2210%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Ccircle%20cx%3D%22-50%22%20cy%3D%22-50%22%20r%3D%227%22%20fill%3D%22%233A1A28%22%2F%3E%20%3Ccircle%20cx%3D%2250%22%20cy%3D%22-50%22%20r%3D%227%22%20fill%3D%22%233A1A28%22%2F%3E%20%3Cellipse%20cx%3D%22-50%22%20cy%3D%22-68%22%20rx%3D%2228%22%20ry%3D%228%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.7%22%2F%3E%20%3Cellipse%20cx%3D%2250%22%20cy%3D%22-68%22%20rx%3D%2228%22%20ry%3D%228%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.7%22%2F%3E%20%3Cpath%20d%3D%22M-72%2C-80%20Q-50%2C-88%20-28%2C-80%22%20stroke%3D%22%233A1A28%22%20stroke-width%3D%224%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3Cpath%20d%3D%22M28%2C-80%20Q50%2C-88%2072%2C-80%22%20stroke%3D%22%233A1A28%22%20stroke-width%3D%224%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3Cpath%20d%3D%22M-30%2C60%20Q-18%2C48%200%2C55%20Q18%2C48%2030%2C60%20Q18%2C72%200%2C70%20Q-18%2C72%20-30%2C60%20Z%22%20fill%3D%22%23C44569%22%2F%3E%20%3Cellipse%20cx%3D%22-80%22%20cy%3D%2220%22%20rx%3D%2222%22%20ry%3D%2214%22%20fill%3D%22%23E89098%22%20opacity%3D%220.5%22%2F%3E%20%3Cellipse%20cx%3D%2280%22%20cy%3D%2220%22%20rx%3D%2222%22%20ry%3D%2214%22%20fill%3D%22%23E89098%22%20opacity%3D%220.5%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%3Ebridal%20glam%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg2%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236A3850%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233A1A28%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg2%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C280%29%22%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22160%22%20ry%3D%22200%22%20fill%3D%22%238B5E3C%22%2F%3E%20%3Cellipse%20cx%3D%22-50%22%20cy%3D%22-50%22%20rx%3D%2222%22%20ry%3D%2210%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cellipse%20cx%3D%2250%22%20cy%3D%22-50%22%20rx%3D%2222%22%20ry%3D%2210%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Ccircle%20cx%3D%22-50%22%20cy%3D%22-50%22%20r%3D%227%22%20fill%3D%22%233A1A28%22%2F%3E%20%3Ccircle%20cx%3D%2250%22%20cy%3D%22-50%22%20r%3D%227%22%20fill%3D%22%233A1A28%22%2F%3E%20%3Cellipse%20cx%3D%22-50%22%20cy%3D%22-68%22%20rx%3D%2228%22%20ry%3D%228%22%20fill%3D%22%233A2025%22%20opacity%3D%220.7%22%2F%3E%20%3Cellipse%20cx%3D%2250%22%20cy%3D%22-68%22%20rx%3D%2228%22%20ry%3D%228%22%20fill%3D%22%233A2025%22%20opacity%3D%220.7%22%2F%3E%20%3Cpath%20d%3D%22M-72%2C-80%20Q-50%2C-88%20-28%2C-80%22%20stroke%3D%22%233A1A28%22%20stroke-width%3D%224%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3Cpath%20d%3D%22M28%2C-80%20Q50%2C-88%2072%2C-80%22%20stroke%3D%22%233A1A28%22%20stroke-width%3D%224%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3Cpath%20d%3D%22M-30%2C60%20Q-18%2C48%200%2C55%20Q18%2C48%2030%2C60%20Q18%2C72%200%2C70%20Q-18%2C72%20-30%2C60%20Z%22%20fill%3D%22%238B2845%22%2F%3E%20%3Cellipse%20cx%3D%22-80%22%20cy%3D%2220%22%20rx%3D%2222%22%20ry%3D%2214%22%20fill%3D%22%23E89098%22%20opacity%3D%220.5%22%2F%3E%20%3Cellipse%20cx%3D%2280%22%20cy%3D%2220%22%20rx%3D%2222%22%20ry%3D%2214%22%20fill%3D%22%23E89098%22%20opacity%3D%220.5%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%3Esmokey%20eye%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg3%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236A3850%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233A1A28%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg3%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C280%29%22%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22160%22%20ry%3D%22200%22%20fill%3D%22%238B5E3C%22%2F%3E%20%3Cellipse%20cx%3D%22-50%22%20cy%3D%22-50%22%20rx%3D%2222%22%20ry%3D%2210%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cellipse%20cx%3D%2250%22%20cy%3D%22-50%22%20rx%3D%2222%22%20ry%3D%2210%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Ccircle%20cx%3D%22-50%22%20cy%3D%22-50%22%20r%3D%227%22%20fill%3D%22%233A1A28%22%2F%3E%20%3Ccircle%20cx%3D%2250%22%20cy%3D%22-50%22%20r%3D%227%22%20fill%3D%22%233A1A28%22%2F%3E%20%3Cellipse%20cx%3D%22-50%22%20cy%3D%22-68%22%20rx%3D%2228%22%20ry%3D%228%22%20fill%3D%22%231A1614%22%20opacity%3D%220.7%22%2F%3E%20%3Cellipse%20cx%3D%2250%22%20cy%3D%22-68%22%20rx%3D%2228%22%20ry%3D%228%22%20fill%3D%22%231A1614%22%20opacity%3D%220.7%22%2F%3E%20%3Cpath%20d%3D%22M-72%2C-80%20Q-50%2C-88%20-28%2C-80%22%20stroke%3D%22%233A1A28%22%20stroke-width%3D%224%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3Cpath%20d%3D%22M28%2C-80%20Q50%2C-88%2072%2C-80%22%20stroke%3D%22%233A1A28%22%20stroke-width%3D%224%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3Cpath%20d%3D%22M-30%2C60%20Q-18%2C48%200%2C55%20Q18%2C48%2030%2C60%20Q18%2C72%200%2C70%20Q-18%2C72%20-30%2C60%20Z%22%20fill%3D%22%236A1F35%22%2F%3E%20%3Cellipse%20cx%3D%22-80%22%20cy%3D%2220%22%20rx%3D%2222%22%20ry%3D%2214%22%20fill%3D%22%23E89098%22%20opacity%3D%220.5%22%2F%3E%20%3Cellipse%20cx%3D%2280%22%20cy%3D%2220%22%20rx%3D%2222%22%20ry%3D%2214%22%20fill%3D%22%23E89098%22%20opacity%3D%220.5%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%3Eeditorial%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    ],
    services: [
      { name: "Glam Makeup", price: 850, duration: 90 },
      { name: "Bridal Makeup + Trial", price: 2800, duration: 180 },
      { name: "Soft Glam", price: 650, duration: 75 },
    ],
    hours: "By appointment",
    phone: "+27 76 333 7766",
    instagram: "@sindimua",
    yearsExperience: 7, verified: true, featured: false,
    rating: 4.8, reviewCount: 89,
    reviews: [
      { id: "r1", customer: "Boitumelo R.", rating: 5, date: "2026-04-21", text: "Sindi did my wedding — flawless. Lasted all day in JHB heat." },
    ],
  },
  {
    id: "t7", name: "Kabelo Mthembu", category: "hair", suburb: "Sunnyside",
    bio: "Silk press, relaxers, treatments, and natural hair specialist. Healthy hair is happy hair.",
    avatar: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20200%20200%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22bg-t7%22%20cx%3D%2250%25%22%20cy%3D%2240%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%235A3A4A%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%235A3A4A%22%20stop-opacity%3D%221%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22url%28%23bg-t7%29%22%2F%3E%3Cpath%20d%3D%22M30%2C200%20Q30%2C150%2070%2C140%20L130%2C140%20Q170%2C150%20170%2C200%20Z%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M50%2C200%20Q50%2C160%2080%2C150%20L120%2C150%20Q150%2C160%20150%2C200%20Z%22%20fill%3D%22%231A1614%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22125%22%20width%3D%2224%22%20height%3D%2220%22%20fill%3D%22%235A3520%22%2F%3E%3Cpath%20d%3D%22M85%2C140%20Q100%2C148%20115%2C140%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.5%22%20fill%3D%22none%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2290%22%20rx%3D%2240%22%20ry%3D%2248%22%20fill%3D%22%235A3520%22%2F%3E%3Cpath%20d%3D%22M58%2C72%20Q55%2C45%20100%2C42%20Q145%2C45%20142%2C72%20Q142%2C68%20100%2C65%20Q58%2C68%2058%2C72%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%2265%22%20cy%3D%2255%22%20r%3D%226%22%20fill%3D%22%230A0808%22%2F%3E%3Ccircle%20cx%3D%2265%22%20cy%3D%2255%22%20r%3D%224%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%2276%22%20cy%3D%2260%22%20r%3D%226%22%20fill%3D%22%230A0808%22%2F%3E%3Ccircle%20cx%3D%2276%22%20cy%3D%2260%22%20r%3D%224%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%2287%22%20cy%3D%2255%22%20r%3D%226%22%20fill%3D%22%230A0808%22%2F%3E%3Ccircle%20cx%3D%2287%22%20cy%3D%2255%22%20r%3D%224%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%2298%22%20cy%3D%2260%22%20r%3D%226%22%20fill%3D%22%230A0808%22%2F%3E%3Ccircle%20cx%3D%2298%22%20cy%3D%2260%22%20r%3D%224%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22109%22%20cy%3D%2255%22%20r%3D%226%22%20fill%3D%22%230A0808%22%2F%3E%3Ccircle%20cx%3D%22109%22%20cy%3D%2255%22%20r%3D%224%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22120%22%20cy%3D%2260%22%20r%3D%226%22%20fill%3D%22%230A0808%22%2F%3E%3Ccircle%20cx%3D%22120%22%20cy%3D%2260%22%20r%3D%224%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22131%22%20cy%3D%2255%22%20r%3D%226%22%20fill%3D%22%230A0808%22%2F%3E%3Ccircle%20cx%3D%22131%22%20cy%3D%2255%22%20r%3D%224%22%20fill%3D%22%231A1614%22%2F%3E%3Cellipse%20cx%3D%2284%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%22116%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%2284%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22116%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M78%2C86%20Q84%2C84%2090%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M110%2C86%20Q116%2C84%20122%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M100%2C98%20Q98%2C108%20100%2C112%20Q102%2C113%20104%2C112%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.6%22%20fill%3D%22none%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M93%2C118%20Q100%2C116%20107%2C118%22%20stroke%3D%22%237A3540%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E",
    cover: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%235A3A4A%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%233A2030%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg%29%22%2F%3E%20%3Cg%20fill%3D%22none%22%20stroke-width%3D%222%22%20opacity%3D%220.5%22%3E%3Cpath%20d%3D%22M0%2C50%20Q300.0%2C30%20600.0%2C60%20T1200%2C40%22%20stroke%3D%22%23C8975B%22%20opacity%3D%220.3%22%2F%3E%3Cpath%20d%3D%22M0%2C80%20Q300.0%2C60%20600.0%2C90%20T1200%2C70%22%20stroke%3D%22%23C8975B%22%20opacity%3D%220.35%22%2F%3E%3Cpath%20d%3D%22M0%2C110%20Q300.0%2C90%20600.0%2C120%20T1200%2C100%22%20stroke%3D%22%23C8975B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M0%2C140%20Q300.0%2C120%20600.0%2C150%20T1200%2C130%22%20stroke%3D%22%23C8975B%22%20opacity%3D%220.45%22%2F%3E%3Cpath%20d%3D%22M0%2C170%20Q300.0%2C150%20600.0%2C180%20T1200%2C160%22%20stroke%3D%22%23C8975B%22%20opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M0%2C200%20Q300.0%2C180%20600.0%2C210%20T1200%2C190%22%20stroke%3D%22%23C8975B%22%20opacity%3D%220.55%22%2F%3E%3Cpath%20d%3D%22M0%2C230%20Q300.0%2C210%20600.0%2C240%20T1200%2C220%22%20stroke%3D%22%23C8975B%22%20opacity%3D%220.6000000000000001%22%2F%3E%3Cpath%20d%3D%22M0%2C260%20Q300.0%2C240%20600.0%2C270%20T1200%2C250%22%20stroke%3D%22%23C8975B%22%20opacity%3D%220.65%22%2F%3E%3Cpath%20d%3D%22M0%2C290%20Q300.0%2C270%20600.0%2C300%20T1200%2C280%22%20stroke%3D%22%23C8975B%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M0%2C320%20Q300.0%2C300%20600.0%2C330%20T1200%2C310%22%20stroke%3D%22%23C8975B%22%20opacity%3D%220.75%22%2F%3E%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%28660.0%2C300.0%29%22%3E%20%3Cpath%20d%3D%22M-100%2C-100%20Q-150%2C-50%20-130%2C50%20Q-100%2C150%20-50%2C180%20L80%2C180%20Q100%2C150%2090%2C80%20Q120%2C40%20100%2C0%20Q120%2C-50%2080%2C-90%20Q40%2C-130%20-10%2C-130%20Q-70%2C-130%20-100%2C-100%20Z%22%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.95%22%2F%3E%20%3Ccircle%20cx%3D%2240%22%20cy%3D%22-10%22%20r%3D%223%22%20fill%3D%22%233A2030%22%2F%3E%20%3Cpath%20d%3D%22M50%2C30%20Q60%2C40%2050%2C50%22%20stroke%3D%22%233A2030%22%20stroke-width%3D%222%22%20fill%3D%22none%22%2F%3E%20%3Cpath%20d%3D%22M30%2C70%20Q45%2C75%2060%2C70%22%20stroke%3D%22%23C44569%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%22180.0%22%20y%3D%22510.0%22%20font-family%3D%22serif%22%20font-size%3D%2256%22%20fill%3D%22%23F2EBE0%22%20font-style%3D%22italic%22%20opacity%3D%220.9%22%3Esalon%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    portfolio: [
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg45%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%235A3A4A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233A2030%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg45%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C280%29%22%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22140%22%20ry%3D%22180%22%20fill%3D%22%23A67855%22%2F%3E%20%3Cpath%20d%3D%22M-140%2C-50%20Q-180%2C-180%20-50%2C-200%20Q0%2C-220%2050%2C-200%20Q180%2C-180%20140%2C-50%20Q170%2C40%20140%2C150%20L100%2C180%20Q70%2C140%2050%2C100%20Q0%2C80%20-50%2C100%20Q-70%2C140%20-100%2C180%20L-140%2C150%20Q-170%2C40%20-140%2C-50%20Z%22%20fill%3D%22%233A2030%22%2F%3E%20%3Ccircle%20cx%3D%22-40%22%20cy%3D%22-30%22%20r%3D%224%22%20fill%3D%22%233A2030%22%2F%3E%20%3Ccircle%20cx%3D%2240%22%20cy%3D%22-30%22%20r%3D%224%22%20fill%3D%22%233A2030%22%2F%3E%20%3Cpath%20d%3D%22M-25%2C40%20Q0%2C50%2025%2C40%22%20stroke%3D%22%233A2030%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Ecurls%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg46%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%235A3A4A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233A2030%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg46%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C280%29%22%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22140%22%20ry%3D%22180%22%20fill%3D%22%23A67855%22%2F%3E%20%3Cpath%20d%3D%22M-140%2C-50%20Q-180%2C-180%20-50%2C-200%20Q0%2C-220%2050%2C-200%20Q180%2C-180%20140%2C-50%20Q170%2C40%20140%2C150%20L100%2C180%20Q70%2C140%2050%2C100%20Q0%2C80%20-50%2C100%20Q-70%2C140%20-100%2C180%20L-140%2C150%20Q-170%2C40%20-140%2C-50%20Z%22%20fill%3D%22%233A2030%22%2F%3E%20%3Ccircle%20cx%3D%22-40%22%20cy%3D%22-30%22%20r%3D%224%22%20fill%3D%22%233A2030%22%2F%3E%20%3Ccircle%20cx%3D%2240%22%20cy%3D%22-30%22%20r%3D%224%22%20fill%3D%22%233A2030%22%2F%3E%20%3Cpath%20d%3D%22M-25%2C40%20Q0%2C50%2025%2C40%22%20stroke%3D%22%233A2030%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Esilk%20press%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg47%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%235A3A4A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233A2030%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg47%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C280%29%22%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22140%22%20ry%3D%22180%22%20fill%3D%22%23A67855%22%2F%3E%20%3Cpath%20d%3D%22M-140%2C-50%20Q-180%2C-180%20-50%2C-200%20Q0%2C-220%2050%2C-200%20Q180%2C-180%20140%2C-50%20Q170%2C40%20140%2C150%20L100%2C180%20Q70%2C140%2050%2C100%20Q0%2C80%20-50%2C100%20Q-70%2C140%20-100%2C180%20L-140%2C150%20Q-170%2C40%20-140%2C-50%20Z%22%20fill%3D%22%233A2030%22%2F%3E%20%3Ccircle%20cx%3D%22-40%22%20cy%3D%22-30%22%20r%3D%224%22%20fill%3D%22%233A2030%22%2F%3E%20%3Ccircle%20cx%3D%2240%22%20cy%3D%22-30%22%20r%3D%224%22%20fill%3D%22%233A2030%22%2F%3E%20%3Cpath%20d%3D%22M-25%2C40%20Q0%2C50%2025%2C40%22%20stroke%3D%22%233A2030%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Eblowout%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    ],
    services: [
      { name: "Silk Press", price: 380, duration: 90 },
      { name: "Deep Treatment", price: 280, duration: 60 },
      { name: "Wash & Style", price: 220, duration: 60 },
      { name: "Relaxer Touch-up", price: 320, duration: 75 },
    ],
    hours: "Mon-Sat 8am - 7pm",
    phone: "+27 81 444 5566",
    instagram: "@kabelohair",
    yearsExperience: 5, verified: false, featured: false,
    rating: 4.5, reviewCount: 54,
    reviews: [
      { id: "r1", customer: "Pretty K.", rating: 5, date: "2026-04-17", text: "My silk press lasted two weeks!" },
    ],
  },
  {
    id: "t8", name: "Andile Nkosi", category: "barber", suburb: "Mamelodi",
    bio: "Old-school cuts, modern fades. Community barber for 12 years. Affordable, reliable, sharp.",
    avatar: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20200%20200%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22bg-t8%22%20cx%3D%2250%25%22%20cy%3D%2240%25%22%20r%3D%2270%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%232A1F1A%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%232A1F1A%22%20stop-opacity%3D%221%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22url%28%23bg-t8%29%22%2F%3E%3Cpath%20d%3D%22M30%2C200%20Q30%2C150%2070%2C140%20L130%2C140%20Q170%2C150%20170%2C200%20Z%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M50%2C200%20Q50%2C160%2080%2C150%20L120%2C150%20Q150%2C160%20150%2C200%20Z%22%20fill%3D%22%231A1614%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22125%22%20width%3D%2224%22%20height%3D%2220%22%20fill%3D%22%237A4F2E%22%2F%3E%3Cpath%20d%3D%22M85%2C140%20Q100%2C148%20115%2C140%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.5%22%20fill%3D%22none%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2290%22%20rx%3D%2240%22%20ry%3D%2248%22%20fill%3D%22%237A4F2E%22%2F%3E%3Cpath%20d%3D%22M62%2C76%20Q60%2C52%20100%2C46%20Q140%2C52%20138%2C76%20L138%2C80%20Q100%2C75%2062%2C80%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Cline%20x1%3D%2274%22%20y1%3D%2276%22%20x2%3D%22126%22%20y2%3D%2276%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%220.8%22%20opacity%3D%220.5%22%2F%3E%3Cellipse%20cx%3D%2284%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Cellipse%20cx%3D%22116%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%2284%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22116%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M78%2C86%20Q84%2C84%2090%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M110%2C86%20Q116%2C84%20122%2C86%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M100%2C98%20Q98%2C108%20100%2C112%20Q102%2C113%20104%2C112%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%220.6%22%20fill%3D%22none%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M93%2C118%20Q100%2C116%20107%2C118%22%20stroke%3D%22%237A3540%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M70%2C108%20Q72%2C128%2085%2C135%20Q100%2C140%20115%2C135%20Q128%2C128%20130%2C108%20Q120%2C118%20100%2C118%20Q80%2C118%2070%2C108%20Z%22%20fill%3D%22%230A0808%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M93%2C118%20Q100%2C116%20107%2C118%22%20stroke%3D%22%235A3530%22%20stroke-width%3D%221%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E",
    cover: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28840.0%2C90.0%29%20rotate%2815%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%2260%22%20height%3D%22350%22%20fill%3D%22%23F2EBE0%22%20rx%3D%2230%22%2F%3E%20%3Cpath%20d%3D%22M0%2C40%20L60%2C80%20M0%2C90%20L60%2C130%20M0%2C140%20L60%2C180%20M0%2C190%20L60%2C230%20M0%2C240%20L60%2C280%20M0%2C290%20L60%2C330%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%2214%22%20opacity%3D%220.9%22%2F%3E%20%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%28144.0%2C300.0%29%20scale%282.2%29%22%20opacity%3D%220.85%22%3E%20%3Ccircle%20cx%3D%2220%22%20cy%3D%2260%22%20r%3D%2214%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%20%3Ccircle%20cx%3D%2250%22%20cy%3D%2260%22%20r%3D%2214%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%20%3Cline%20x1%3D%2228%22%20y1%3D%2250%22%20x2%3D%22120%22%20y2%3D%220%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%20%3Cline%20x1%3D%2242%22%20y1%3D%2250%22%20x2%3D%22120%22%20y2%3D%220%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2296.0%22%20y%3D%22552.0%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%20opacity%3D%220.7%22%3E%E2%80%94%20precision%20%C2%B7%20craft%20%C2%B7%20style%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    portfolio: [
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g66%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g66%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-30%22%20r%3D%22100%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M-90%2C30%20Q-100%2C80%20-70%2C120%20Q0%2C150%2070%2C120%20Q100%2C80%2090%2C30%20Q60%2C40%200%2C40%20Q-60%2C40%20-90%2C30%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22120%22%20r%3D%22130%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Ebeard%20trim%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g67%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g67%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22110%22%20fill%3D%22%238B5E3C%22%2F%3E%3Crect%20x%3D%22-110%22%20y%3D%22-130%22%20width%3D%22220%22%20height%3D%2250%22%20fill%3D%22%231A1614%22%2F%3E%3Cline%20x1%3D%22-110%22%20y1%3D%22-80%22%20x2%3D%22110%22%20y2%3D%22-80%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22100%22%20r%3D%22130%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Eline%20up%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    ],
    services: [
      { name: "Standard Cut", price: 80, duration: 30 },
      { name: "Cut + Beard", price: 130, duration: 45 },
      { name: "Kids Cut", price: 60, duration: 25 },
    ],
    hours: "Mon-Sun 7am - 8pm",
    phone: "+27 78 901 2345",
    instagram: "",
    yearsExperience: 12, verified: true, featured: false,
    rating: 4.7, reviewCount: 211,
    reviews: [
      { id: "r1", customer: "Jacob M.", rating: 5, date: "2026-04-24", text: "Reliable, affordable, sharp every time. The community OG." },
    ],
  },
];

// Time slots for booking
const TIME_SLOTS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];

// Generate realistic seed bookings for demo purposes — populates the Pro Dashboard
// when someone signs in as a technician so they can see how it looks with real data.
const generateSeedBookings = (tech) => {
  if (!tech) return [];
  const today = new Date();
  const isoFromOffset = (days) => {
    const d = new Date(today);
    d.setDate(d.getDate() + days);
    return d.toISOString().split("T")[0];
  };
  const services = tech.services;
  const pickService = (i) => services[i % services.length];
  const customers = [
    { name: "Sipho Mahlangu", id: "c-sipho" },
    { name: "Karabo Ndlovu", id: "c-karabo" },
    { name: "Lebo Khumalo", id: "c-lebo" },
    { name: "Tshepo Molefe", id: "c-tshepo" },
    { name: "Bongi Sibanyoni", id: "c-bongi" },
    { name: "Mpho Radebe", id: "c-mpho" },
    { name: "Refilwe Mahlangu", id: "c-refilwe" },
    { name: "Themba Zwane", id: "c-themba" },
    { name: "Andile Mokoena", id: "c-andile" },
    { name: "Kgomotso Pule", id: "c-kgomotso" },
    { name: "Sizwe Dube", id: "c-sizwe" },
    { name: "Naledi Mthembu", id: "c-naledi" },
    { name: "Wandile Mahlobo", id: "c-wandile" },
    { name: "Thandi Maseko", id: "c-thandi" },
  ];

  const make = (offset, time, status, serviceIdx, customerIdx, notes = "") => ({
    id: `seed-b-${offset}-${time.replace(":", "")}-${customerIdx}`,
    tech,
    service: pickService(serviceIdx),
    date: isoFromOffset(offset),
    time,
    notes,
    customerName: customers[customerIdx % customers.length].name,
    customerId: customers[customerIdx % customers.length].id,
    status,
    createdAt: new Date(today.getTime() - Math.abs(offset) * 86400000).toISOString(),
  });

  return [
    // Today — confirmed appointments to populate "Today's schedule"
    make(0, "10:00", "confirmed", 0, 0, "Regular client — fade as usual"),
    make(0, "11:30", "confirmed", 2, 1),
    make(0, "14:00", "confirmed", 1, 2, "First time — referred by Sipho"),

    // Upcoming this week
    make(1, "09:00", "confirmed", 0, 3),
    make(1, "15:00", "confirmed", 3, 4, "Wants design — bring reference pic"),
    make(2, "11:00", "confirmed", 2, 5),
    make(3, "10:00", "confirmed", 0, 6),
    make(4, "16:00", "confirmed", 1, 7),

    // Pending — needs Accept/Decline
    make(2, "14:00", "pending", 0, 8, "New client — booked via search"),
    make(5, "12:00", "pending", 2, 9),
    make(6, "10:30", "pending", 3, 10),

    // Past completed — drives earnings/insights
    make(-1, "10:00", "completed", 0, 0),
    make(-1, "14:00", "completed", 1, 11),
    make(-2, "11:00", "completed", 2, 1),
    make(-2, "15:00", "completed", 0, 12),
    make(-3, "09:00", "completed", 0, 2),
    make(-3, "16:00", "completed", 1, 13),
    make(-4, "10:30", "completed", 3, 3),
    make(-5, "13:00", "completed", 0, 4),
    make(-5, "14:30", "completed", 2, 5),
    make(-6, "11:00", "completed", 1, 6),
    make(-7, "10:00", "completed", 0, 7),
    make(-7, "16:00", "completed", 0, 0),
    make(-9, "11:00", "completed", 2, 8),
    make(-10, "14:00", "completed", 1, 9),
    make(-12, "10:00", "completed", 0, 10),
    make(-14, "15:00", "completed", 3, 11),
    make(-16, "11:00", "completed", 0, 12),
    make(-18, "13:00", "completed", 2, 13),
    make(-21, "10:00", "completed", 0, 0),
    make(-24, "14:00", "completed", 1, 1),
    make(-27, "11:00", "completed", 0, 2),

    // Cancelled (rare)
    make(-3, "12:00", "cancelled", 1, 4, "Client had to reschedule"),
  ];
};

// ============================================================================
// UTILITIES
// ============================================================================
const formatPrice = (n) => `R${n.toLocaleString("en-ZA")}`;
const formatDuration = (m) => m >= 60 ? `${Math.floor(m / 60)}h ${m % 60 ? (m % 60) + "m" : ""}`.trim() : `${m}m`;
const formatDate = (iso) => new Date(iso).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" });
const cn = (...c) => c.filter(Boolean).join(" ");
const todayISO = () => new Date().toISOString().split("T")[0];
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().split("T")[0]; };
const formatDay = (iso) => new Date(iso).toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short" });

// ============================================================================
// LOGO
// ============================================================================
const Logo = ({ size = 32, color = "var(--ink)" }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <path d="M30 25 Q 30 15, 42 15 Q 54 15, 54 28 Q 54 38, 42 42 Q 30 46, 30 55 Q 30 65, 42 65"
        stroke={color} strokeWidth="5" strokeLinecap="round" fill="none"/>
      <path d="M70 35 Q 80 35, 80 50 Q 80 65, 65 70 Q 55 72, 50 70"
        stroke={color} strokeWidth="5" strokeLinecap="round" fill="none"/>
      <rect x="20" y="48" width="18" height="10" rx="1" fill={color}/>
      <line x1="23" y1="48" x2="23" y2="44" stroke={color} strokeWidth="1.5"/>
      <line x1="27" y1="48" x2="27" y2="44" stroke={color} strokeWidth="1.5"/>
      <line x1="31" y1="48" x2="31" y2="44" stroke={color} strokeWidth="1.5"/>
      <line x1="35" y1="48" x2="35" y2="44" stroke={color} strokeWidth="1.5"/>
      <circle cx="58" cy="55" r="4" fill="none" stroke={color} strokeWidth="2"/>
      <line x1="61" y1="52" x2="72" y2="48" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <line x1="61" y1="58" x2="72" y2="62" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
    <span className="serif" style={{ fontSize: size * 0.62, fontWeight: 600, letterSpacing: "-0.03em", color }}>
      StyleConnect
    </span>
  </div>
);

// ============================================================================
// PRIMITIVES
// ============================================================================
const Btn = ({ variant = "primary", size = "md", children, icon: Icon, iconRight: IconR, ...props }) => {
  const sizes = {
    sm: { padding: "8px 14px", fontSize: 13 },
    md: { padding: "12px 22px", fontSize: 14 },
    lg: { padding: "16px 30px", fontSize: 15 },
  };
  const variants = {
    primary: { background: "var(--ink)", color: "var(--cream)" },
    gold: { background: "var(--gold)", color: "var(--ink)" },
    outline: { background: "transparent", color: "var(--ink)", border: "1.5px solid var(--ink)" },
    ghost: { background: "transparent", color: "var(--ink)" },
    cream: { background: "var(--cream-dark)", color: "var(--ink)" },
    danger: { background: "transparent", color: "var(--terracotta)", border: "1.5px solid var(--terracotta)" },
  };
  return (
    <button
      {...props}
      style={{
        ...sizes[size],
        ...variants[variant],
        fontWeight: 500,
        borderRadius: 999,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        transition: "all 0.2s ease",
        whiteSpace: "nowrap",
        ...props.style,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-1px)";
        if (variant === "primary") e.currentTarget.style.background = "var(--ink-soft)";
        if (variant === "gold") e.currentTarget.style.background = "var(--gold-deep)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        if (variant === "primary") e.currentTarget.style.background = "var(--ink)";
        if (variant === "gold") e.currentTarget.style.background = "var(--gold)";
      }}
    >
      {Icon && <Icon size={size === "sm" ? 14 : size === "lg" ? 18 : 16} />}
      {children}
      {IconR && <IconR size={size === "sm" ? 14 : size === "lg" ? 18 : 16} />}
    </button>
  );
};

const Input = ({ label, icon: Icon, error, ...props }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    {label && (
      <label style={{ fontSize: 12, fontWeight: 500, color: "var(--ink-mute)", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        {label}
      </label>
    )}
    <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
      {Icon && (
        <Icon size={16} style={{ position: "absolute", left: 14, color: "var(--ink-mute)" }} />
      )}
      <input
        {...props}
        style={{
          width: "100%",
          padding: Icon ? "13px 14px 13px 40px" : "13px 14px",
          border: error ? "1.5px solid var(--terracotta)" : "1.5px solid var(--line)",
          borderRadius: 10,
          fontSize: 14,
          background: "var(--white)",
          color: "var(--ink)",
          transition: "border-color 0.2s",
          ...props.style,
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--ink)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = error ? "var(--terracotta)" : "var(--line)")}
      />
    </div>
    {error && <span style={{ fontSize: 12, color: "var(--terracotta)" }}>{error}</span>}
  </div>
);

const Textarea = ({ label, ...props }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    {label && (
      <label style={{ fontSize: 12, fontWeight: 500, color: "var(--ink-mute)", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        {label}
      </label>
    )}
    <textarea
      {...props}
      style={{
        width: "100%",
        padding: "13px 14px",
        border: "1.5px solid var(--line)",
        borderRadius: 10,
        fontSize: 14,
        background: "var(--white)",
        color: "var(--ink)",
        resize: "vertical",
        minHeight: 90,
        fontFamily: "inherit",
        ...props.style,
      }}
      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--ink)")}
      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--line)")}
    />
  </div>
);

const Stars = ({ value, size = 14, interactive = false, onChange }) => {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "inline-flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <Star
          key={n} size={size}
          fill={n <= (hover || value) ? "var(--gold)" : "transparent"}
          color={n <= (hover || value) ? "var(--gold)" : "var(--line)"}
          style={{ cursor: interactive ? "pointer" : "default" }}
          onMouseEnter={() => interactive && setHover(n)}
          onMouseLeave={() => interactive && setHover(0)}
          onClick={() => interactive && onChange?.(n)}
        />
      ))}
    </div>
  );
};

const Badge = ({ children, color = "ink", icon: Icon }) => {
  const colors = {
    ink: { bg: "var(--ink)", color: "var(--cream)" },
    gold: { bg: "var(--gold)", color: "var(--ink)" },
    cream: { bg: "var(--cream-dark)", color: "var(--ink-soft)" },
    sage: { bg: "var(--sage)", color: "var(--cream)" },
    plum: { bg: "var(--plum)", color: "var(--cream)" },
  };
  const c = colors[color];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "4px 10px", borderRadius: 999, fontSize: 11,
      fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase",
      background: c.bg, color: c.color
    }}>
      {Icon && <Icon size={11} />}
      {children}
    </span>
  );
};

const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);
  const Icon = type === "success" ? CheckCircle2 : AlertCircle;
  return (
    <div style={{
      position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
      background: "var(--ink)", color: "var(--cream)", padding: "14px 22px",
      borderRadius: 999, display: "flex", alignItems: "center", gap: 10,
      boxShadow: "var(--shadow-lg)", zIndex: 9999,
      animation: "fadeUp 0.4s ease-out",
    }}>
      <Icon size={18} color={type === "success" ? "var(--gold)" : "var(--terracotta)"} />
      <span style={{ fontSize: 14 }}>{message}</span>
    </div>
  );
};

const Modal = ({ open, onClose, children, maxWidth = 560 }) => {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(26,22,20,0.55)",
        backdropFilter: "blur(4px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20, zIndex: 1000, animation: "fadeIn 0.2s ease-out"
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-inner"
        style={{
          background: "var(--cream)", borderRadius: 20, maxWidth, width: "100%",
          maxHeight: "92vh", overflowY: "auto", padding: 32,
          boxShadow: "var(--shadow-lg)",
          animation: "scaleIn 0.25s ease-out"
        }}
      >
        {children}
      </div>
    </div>
  );
};

// ============================================================================
// HEADER / NAV
// ============================================================================
const Header = ({ user, onNav, currentRoute, onLogout, onSignIn }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(250,246,240,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--line-soft)",
      }}>
        <div style={{
          maxWidth: 1320, margin: "0 auto", padding: "16px 24px",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24,
        }}>
          <div onClick={() => onNav("home")} style={{ cursor: "pointer" }}>
            <Logo size={30} />
          </div>

          <nav className="desktop-only" style={{ display: "flex", gap: 32, alignItems: "center" }}>
            <button onClick={() => onNav("explore")} style={navLinkStyle(currentRoute === "explore")}>
              Explore
            </button>
            <button onClick={() => onNav("how-it-works")} style={navLinkStyle(currentRoute === "how-it-works")}>
              How it works
            </button>
            <button onClick={() => onNav("for-pros")} style={navLinkStyle(currentRoute === "for-pros")}>
              For Professionals
            </button>
          </nav>

          <div className="desktop-only" style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {user ? (
              <>
                <button
                  onClick={() => onNav(user.role === "tech" ? "dashboard" : "account")}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "6px 14px 6px 6px", borderRadius: 999,
                    border: "1px solid var(--line)", background: "var(--white)"
                  }}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: "var(--ink)", color: "var(--cream)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 600
                  }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{user.name.split(" ")[0]}</span>
                </button>
                <button onClick={onLogout} title="Log out" style={{ padding: 8, color: "var(--ink-mute)" }}>
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <>
                <Btn variant="ghost" size="sm" onClick={() => onSignIn("login")}>Sign in</Btn>
                <Btn variant="primary" size="sm" onClick={() => onSignIn("register")}>Join StyleConnect</Btn>
              </>
            )}
          </div>

          <button
            type="button"
            className="mobile-only"
            onClick={(e) => { e.stopPropagation(); setMenuOpen(true); }}
            aria-label="Open menu"
            style={{
              padding: 10, background: "var(--white)", borderRadius: 10,
              border: "1px solid var(--line-soft)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <Menu size={20} color="var(--ink)" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="mobile-only"
          onClick={() => setMenuOpen(false)}
          style={{
            position: "fixed", inset: 0, zIndex: 2000,
            background: "rgba(26,22,20,0.4)",
            backdropFilter: "blur(4px)",
            animation: "fadeIn 0.2s ease-out",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "absolute", top: 0, right: 0, bottom: 0,
              width: "min(360px, 88vw)",
              background: "var(--cream)",
              padding: 24, display: "flex", flexDirection: "column",
              boxShadow: "var(--shadow-lg)",
              animation: "slideInRight 0.25s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
              <Logo size={26} />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: "var(--white)", border: "1px solid var(--line-soft)",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}
              >
                <X size={18} color="var(--ink)" />
              </button>
            </div>
            <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {[
                ["home", "Home"], ["explore", "Explore"],
                ["how-it-works", "How it works"], ["for-pros", "For Professionals"]
              ].map(([r, label]) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => { onNav(r); setMenuOpen(false); }}
                  style={{
                    textAlign: "left", padding: "16px 4px", fontSize: 22, fontWeight: 500,
                    borderBottom: "1px solid var(--line-soft)",
                    fontFamily: "'Fraunces', serif", letterSpacing: "-0.02em",
                    color: currentRoute === r ? "var(--gold-deep)" : "var(--ink)",
                  }}
                >{label}</button>
              ))}
            </nav>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
              {user ? (
                <>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: 12, borderRadius: 12,
                    background: "var(--white)", border: "1px solid var(--line-soft)",
                    marginBottom: 4
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: "50%",
                      background: "var(--ink)", color: "var(--cream)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, fontWeight: 600
                    }}>{user.name.charAt(0).toUpperCase()}</div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
                      <div style={{ fontSize: 11, color: "var(--ink-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        {user.role === "tech" ? "Pro account" : "Customer"}
                      </div>
                    </div>
                  </div>
                  <Btn variant="primary" onClick={() => { onNav(user.role === "tech" ? "dashboard" : "account"); setMenuOpen(false); }}>
                    {user.role === "tech" ? "My Dashboard" : "My Account"}
                  </Btn>
                  <Btn variant="outline" icon={LogOut} onClick={() => { onLogout(); setMenuOpen(false); }}>Log out</Btn>
                </>
              ) : (
                <>
                  <Btn variant="primary" onClick={() => { onSignIn("login"); setMenuOpen(false); }}>Sign in</Btn>
                  <Btn variant="outline" onClick={() => { onSignIn("register"); setMenuOpen(false); }}>Join StyleConnect</Btn>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const navLinkStyle = (active) => ({
  fontSize: 14, fontWeight: 500, color: active ? "var(--ink)" : "var(--ink-mute)",
  position: "relative", padding: "4px 0",
  borderBottom: active ? "2px solid var(--gold)" : "2px solid transparent",
  transition: "all 0.2s",
});

// ============================================================================
// LANDING PAGE
// ============================================================================
// ============================================================================
// HERO COLLAGE — visual composition for the right side of the landing hero
// ============================================================================
const HeroCollage = ({ technicians, onNav }) => {
  const featured = technicians.filter((t) => t.featured);
  const t1 = featured[0] || technicians[0];
  const t2 = featured[1] || technicians[1];
  const t3 = featured[2] || technicians[2];

  const cardBase = {
    background: "var(--white)",
    border: "1px solid var(--line-soft)",
    borderRadius: 18,
    overflow: "hidden",
    boxShadow: "var(--shadow-md)",
  };

  return (
    <div className="hero-collage anim-fade-up" style={{
      position: "relative",
      width: "100%",
      maxWidth: 420,
      marginLeft: "auto",
      animationDelay: "0.15s",
    }}>
      {/* Background ampersand */}
      <div className="italic-serif" aria-hidden style={{
        position: "absolute", top: "-30px", right: "-15px", fontSize: 180,
        color: "var(--gold)", opacity: 0.1, lineHeight: 1, fontWeight: 300,
        pointerEvents: "none", fontFamily: "'Fraunces', serif", zIndex: 0,
      }}>&</div>

      <div style={{
        position: "relative", zIndex: 1,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: "auto auto",
        gap: 16,
      }}>
        {/* TALL FEATURED CARD — left column, spans both rows */}
        <div
          onClick={() => onNav("tech-profile", { id: t1.id })}
          style={{
            ...cardBase,
            gridRow: "1 / span 2",
            cursor: "pointer",
            transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s",
            boxShadow: "var(--shadow-lg)",
            display: "flex",
            flexDirection: "column",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
        >
          <div style={{ position: "relative", flex: 1, minHeight: 240, overflow: "hidden" }}>
            <img src={t1.portfolio[0]} alt="" style={{
              position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover"
            }} />
            <div style={{
              position: "absolute", top: 14, left: 14,
              background: "rgba(26,22,20,0.85)", color: "var(--cream)",
              padding: "5px 11px", borderRadius: 999, fontSize: 10,
              display: "flex", alignItems: "center", gap: 5,
              fontWeight: 600, letterSpacing: "0.06em",
            }}>
              <Verified size={10} color="var(--gold)" />
              <span style={{ textTransform: "uppercase" }}>Verified</span>
            </div>
            <div style={{
              position: "absolute", top: 14, right: 14,
              width: 32, height: 32, borderRadius: "50%",
              background: "rgba(255,255,255,0.95)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Heart size={14} color="var(--terracotta)" fill="var(--terracotta)" />
            </div>
          </div>
          <div style={{ padding: 16, flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <img src={t1.avatar} alt="" style={{
                width: 34, height: 34, borderRadius: "50%", objectFit: "cover",
                border: "2px solid var(--cream)"
              }} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="serif" style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t1.name}</div>
                <div style={{ fontSize: 11, color: "var(--ink-mute)", marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {CATEGORIES.find((c) => c.id === t1.category)?.label} · {t1.suburb}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 10, borderTop: "1px solid var(--line-soft)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Star size={13} fill="var(--gold)" color="var(--gold)" />
                <span style={{ fontSize: 13, fontWeight: 600 }}>{t1.rating}</span>
                <span style={{ fontSize: 11, color: "var(--ink-mute)" }}>({t1.reviewCount})</span>
              </div>
              <span style={{ fontSize: 11, color: "var(--ink-mute)" }}>
                from <span style={{ color: "var(--ink)", fontWeight: 600 }}>R{Math.min(...t1.services.map((s) => s.price))}</span>
              </span>
            </div>
          </div>
        </div>

        {/* TOP RIGHT — secondary pro card */}
        <div
          onClick={() => onNav("tech-profile", { id: t2.id })}
          style={{
            ...cardBase,
            cursor: "pointer",
            transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
        >
          <div style={{ position: "relative", paddingTop: "75%", overflow: "hidden" }}>
            <img src={t2.portfolio[0]} alt="" style={{
              position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover"
            }} />
          </div>
          <div style={{ padding: 12, display: "flex", alignItems: "center", gap: 8 }}>
            <img src={t2.avatar} alt="" style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover" }} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="serif" style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t2.name.split(" ")[0]}</div>
              <div style={{ fontSize: 10, color: "var(--ink-mute)", marginTop: 1 }}>{t2.suburb}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 3, flexShrink: 0 }}>
              <Star size={11} fill="var(--gold)" color="var(--gold)" />
              <span style={{ fontSize: 12, fontWeight: 600 }}>{t2.rating}</span>
            </div>
          </div>
        </div>

        {/* BOTTOM RIGHT — booking confirmation card (dark) */}
        <div style={{
          background: "var(--ink)", color: "var(--cream)",
          borderRadius: 18, padding: 16,
          display: "flex", flexDirection: "column", gap: 12,
          boxShadow: "var(--shadow-lg)",
          minHeight: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              background: "var(--gold)", display: "flex",
              alignItems: "center", justifyContent: "center", flexShrink: 0
            }}>
              <CheckCircle2 size={18} color="var(--ink)" strokeWidth={2.5} />
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: 9, color: "var(--gold)", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, marginBottom: 1 }}>
                Booking confirmed
              </div>
              <div className="serif" style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.15 }}>
                Sat · 10:30 AM
              </div>
            </div>
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: 4,
            paddingTop: 10, borderTop: "1px solid rgba(242,235,224,0.15)"
          }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={11} fill="var(--gold)" color="var(--gold)" />
            ))}
            <span style={{ fontSize: 11, color: "var(--line)", marginLeft: 6, opacity: 0.85 }}>
              <span style={{ color: "var(--cream)", fontWeight: 600 }}>4.9</span> · 2,341 reviews
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const LandingPage = ({ onNav, onSearch, technicians }) => {
  const [searchQ, setSearchQ] = useState("");
  const [searchCat, setSearchCat] = useState("");
  const featured = technicians.filter(t => t.featured);

  return (
    <div>
      {/* HERO */}
      <section className="grain hero-section" style={{
        position: "relative",
        background: "linear-gradient(135deg, var(--cream) 0%, var(--bone) 60%, var(--cream-dark) 100%)",
        padding: "80px 24px 100px", overflow: "hidden",
      }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", position: "relative" }}>
          <div className="hero-grid" style={{
            display: "grid", gap: 56, alignItems: "start",
            gridTemplateColumns: "1.4fr 1fr",
          }}>
            <div className="anim-fade-up">
              <Badge color="cream" icon={MapPin}>Pretoria's Beauty Network</Badge>
              <h1 className="serif" style={{
                fontSize: "clamp(40px, 5vw, 72px)", fontWeight: 500,
                lineHeight: 1.02, marginTop: 24, marginBottom: 24,
                letterSpacing: "-0.02em",
              }}>
                Find your <span className="italic-serif" style={{ color: "var(--gold-deep)" }}>perfect</span> beauty pro.
                <br/>Book in seconds.
              </h1>
              <p style={{
                fontSize: 18, color: "var(--ink-soft)",
                lineHeight: 1.6, marginBottom: 32, maxWidth: 520
              }}>
                From master barbers in Hatfield to bridal MUAs in Lynnwood — discover trusted beauty technicians, see real work, and book instantly.
              </p>
            </div>

            {/* VISUAL COLLAGE — right column on desktop */}
            <HeroCollage technicians={technicians} onNav={onNav} />
          </div>

          {/* SEARCH BAR — full width below the grid */}
          <div className="anim-fade-up" style={{ marginTop: 56, animationDelay: "0.2s" }}>
            <div style={{
              background: "var(--white)", borderRadius: 999, padding: 8,
              display: "flex", alignItems: "center", gap: 4,
              boxShadow: "var(--shadow-md)",
              border: "1px solid var(--line-soft)"
            }}>
              <div style={{ flex: 1, padding: "8px 12px", display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                <Search size={16} color="var(--ink-mute)" style={{ flexShrink: 0 }} />
                <input
                  placeholder="Search service or name…"
                  value={searchQ}
                  onChange={(e) => setSearchQ(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && onSearch({ q: searchQ, cat: searchCat })}
                  style={{ border: "none", outline: "none", fontSize: 15, width: "100%", background: "transparent", minWidth: 0 }}
                />
              </div>
              <select
                className="desktop-only"
                value={searchCat} onChange={(e) => setSearchCat(e.target.value)}
                style={{
                  border: "none", outline: "none", fontSize: 15, padding: "8px 16px",
                  background: "transparent", color: searchCat ? "var(--ink)" : "var(--ink-mute)",
                  cursor: "pointer", appearance: "none", paddingRight: 24,
                  borderLeft: "1px solid var(--line-soft)",
                }}
              >
                <option value="">All categories</option>
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
              <Btn icon={Search} onClick={() => onSearch({ q: searchQ, cat: searchCat })}>
                <span className="desktop-only">Search</span>
              </Btn>
            </div>

            {/* CATEGORY PILLS */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
              {CATEGORIES.map(c => (
                <button
                  key={c.id}
                  onClick={() => onSearch({ cat: c.id })}
                  style={{
                    padding: "6px 16px 6px 6px", borderRadius: 999, fontSize: 13,
                    background: "var(--white)", border: "1px solid var(--line)",
                    display: "flex", alignItems: "center", gap: 8, fontWeight: 500,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--ink)"; e.currentTarget.style.color = "var(--cream)"; e.currentTarget.style.borderColor = "var(--ink)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "var(--white)"; e.currentTarget.style.color = "var(--ink)"; e.currentTarget.style.borderColor = "var(--line)"; }}
                >
                  <span style={{
                    width: 26, height: 26, borderRadius: "50%",
                    background: c.bg, display: "flex",
                    alignItems: "center", justifyContent: "center", flexShrink: 0
                  }}>
                    <c.Icon size={14} color={c.color} />
                  </span>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* STATS STRIP */}
          <div className="stats-strip" style={{
            marginTop: 80, padding: "32px 32px",
            background: "var(--ink)", color: "var(--cream)", borderRadius: 24,
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 32,
          }}>
            {[
              { n: "500+", l: "Verified pros" },
              { n: "12K+", l: "Bookings made" },
              { n: "4.8", l: "Average rating", icon: Star },
              { n: "14", l: "Pretoria suburbs" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div className="serif" style={{ fontSize: "clamp(34px, 5vw, 48px)", fontWeight: 500, letterSpacing: "-0.04em", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  {s.n}
                  {s.icon && <s.icon size={28} fill="var(--gold)" color="var(--gold)" />}
                </div>
                <div style={{ fontSize: 12, color: "var(--line)", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 6 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROS */}
      <section style={{ padding: "100px 24px", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
            <div>
              <Badge color="gold" icon={Crown}>Hand-picked</Badge>
              <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 500, marginTop: 16, lineHeight: 1 }}>
                Featured <span className="italic-serif" style={{ color: "var(--gold-deep)" }}>this week</span>
              </h2>
            </div>
            <Btn variant="outline" iconRight={ArrowRight} onClick={() => onNav("explore")}>See all pros</Btn>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 24,
          }}>
            {featured.map((t, i) => (
              <TechCard key={t.id} tech={t} onClick={() => onNav("tech-profile", { id: t.id })} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "100px 24px", background: "var(--bone)" }} className="grain">
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <Badge color="cream">Simple process</Badge>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 500, marginTop: 16, lineHeight: 1 }}>
              Three steps to your <span className="italic-serif" style={{ color: "var(--gold-deep)" }}>best look</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
            {[
              { n: "01", t: "Browse & discover", d: "Search by service, suburb, or rating. See real portfolios from real Pretoria pros." },
              { n: "02", t: "Book in 30 seconds", d: "Pick a service, choose a time, confirm. No phone tag, no guessing prices." },
              { n: "03", t: "Look incredible", d: "Show up, get glow up. Leave a review to help the next person find their pro." },
            ].map((step, i) => (
              <div key={i} style={{ position: "relative", padding: "40px 32px", background: "var(--cream)", borderRadius: 20, border: "1px solid var(--line-soft)" }}>
                <div className="serif italic-serif" style={{ fontSize: 64, color: "var(--gold)", lineHeight: 1, fontWeight: 400, opacity: 0.7 }}>
                  {step.n}
                </div>
                <h3 className="serif" style={{ fontSize: 26, fontWeight: 500, marginTop: 16, marginBottom: 12 }}>{step.t}</h3>
                <p style={{ color: "var(--ink-soft)", lineHeight: 1.6 }}>{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOR PROS CTA */}
      <section style={{ padding: "100px 24px", background: "var(--ink)", color: "var(--cream)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr", gap: 40 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 60, alignItems: "center" }}>
            <div>
              <Badge color="gold">For Professionals</Badge>
              <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 500, marginTop: 20, lineHeight: 1, color: "var(--cream)" }}>
                Grow your <span className="italic-serif" style={{ color: "var(--gold)" }}>chair</span>.
                <br/>Be discovered.
              </h2>
              <p style={{ fontSize: 17, color: "var(--line)", marginTop: 24, lineHeight: 1.6 }}>
                Showcase your work, fill your slots, and build a real client base. Your portfolio. Your prices. Zero booking commission for the first 90 days.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
                <Btn variant="gold" iconRight={ArrowRight} onClick={() => onNav("for-pros")}>Become a pro</Btn>
                <Btn variant="ghost" style={{ color: "var(--cream)" }} onClick={() => onNav("how-it-works")}>Learn more</Btn>
              </div>
            </div>
            <div style={{
              background: "var(--ink-soft)", borderRadius: 24, padding: 36,
              border: "1px solid #2a2420"
            }}>
              {[
                [TrendingUp, "Profile views & insights"],
                [Calendar, "Booking calendar (built-in)"],
                [Star, "Verified reviews build trust"],
                [DollarSign, "0% commission for 90 days"],
              ].map(([Icon, text], i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 16,
                  padding: "16px 0",
                  borderBottom: i < 3 ? "1px solid #2a2420" : "none"
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, background: "var(--gold)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon size={18} color="var(--ink)" />
                  </div>
                  <span style={{ fontSize: 15, color: "var(--cream)" }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

const TechCard = ({ tech, onClick, delay = 0 }) => {
  const cat = CATEGORIES.find(c => c.id === tech.category);
  return (
    <article
      onClick={onClick}
      className="hover-lift anim-fade-up"
      style={{
        background: "var(--white)", borderRadius: 20, overflow: "hidden",
        cursor: "pointer", border: "1px solid var(--line-soft)",
        animationDelay: `${delay}s`,
      }}
    >
      <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden" }}>
        <img src={tech.portfolio[0]} alt={tech.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s" }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
        />
        {tech.verified && (
          <div style={{ position: "absolute", top: 14, left: 14 }}>
            <Badge color="ink" icon={Verified}>Verified</Badge>
          </div>
        )}
        <button
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "absolute", top: 14, right: 14,
            width: 36, height: 36, borderRadius: "50%",
            background: "rgba(255,255,255,0.95)", display: "flex",
            alignItems: "center", justifyContent: "center",
            backdropFilter: "blur(8px)",
          }}
        >
          <Heart size={16} />
        </button>
      </div>
      <div style={{ padding: "20px 22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3 className="serif" style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.1, marginBottom: 4 }}>{tech.name}</h3>
            <div style={{ fontSize: 13, color: "var(--ink-mute)", display: "flex", alignItems: "center", gap: 6 }}>
              {cat?.Icon && <cat.Icon size={12} color={cat.color} />}<span>{cat?.label}</span>
              <span style={{ color: "var(--line)" }}>•</span>
              <MapPin size={11} />{tech.suburb}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--line-soft)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Star size={14} fill="var(--gold)" color="var(--gold)" />
            <span style={{ fontSize: 14, fontWeight: 600 }}>{tech.rating}</span>
            <span style={{ fontSize: 13, color: "var(--ink-mute)" }}>({tech.reviewCount})</span>
          </div>
          <span style={{ fontSize: 13, color: "var(--ink-mute)" }}>
            from <span style={{ color: "var(--ink)", fontWeight: 600 }}>{formatPrice(Math.min(...tech.services.map(s => s.price)))}</span>
          </span>
        </div>
      </div>
    </article>
  );
};

// ============================================================================
// EXPLORE / SEARCH
// ============================================================================
const ExplorePage = ({ technicians, onNav, initialFilters = {} }) => {
  const [filters, setFilters] = useState({
    q: initialFilters.q || "",
    cat: initialFilters.cat || "",
    suburb: initialFilters.suburb || "",
    minRating: 0,
    sort: "featured",
    ...initialFilters,
  });

  const filtered = useMemo(() => {
    let list = technicians.filter(t => {
      if (filters.q && !`${t.name} ${t.bio}`.toLowerCase().includes(filters.q.toLowerCase())) return false;
      if (filters.cat && t.category !== filters.cat) return false;
      if (filters.suburb && t.suburb !== filters.suburb) return false;
      if (filters.minRating && t.rating < filters.minRating) return false;
      return true;
    });
    if (filters.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    else if (filters.sort === "reviews") list.sort((a, b) => b.reviewCount - a.reviewCount);
    else if (filters.sort === "price") list.sort((a, b) => Math.min(...a.services.map(s => s.price)) - Math.min(...b.services.map(s => s.price)));
    else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return list;
  }, [technicians, filters]);

  return (
    <div style={{ background: "var(--cream)", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "40px 24px 80px" }}>
        <div style={{ marginBottom: 32 }}>
          <h1 className="serif" style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 500, lineHeight: 1 }}>
            Explore <span className="italic-serif" style={{ color: "var(--gold-deep)" }}>Pretoria</span>'s pros
          </h1>
          <p style={{ color: "var(--ink-mute)", marginTop: 12, fontSize: 16 }}>{filtered.length} technicians available</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 32 }}>
          {/* FILTERS */}
          <div className="explore-filters" style={{
            background: "var(--white)", borderRadius: 16, padding: 20,
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 12, border: "1px solid var(--line-soft)"
          }}>
            <Input icon={Search} placeholder="Search by name or service" value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value })} />
            <select value={filters.cat} onChange={(e) => setFilters({ ...filters, cat: e.target.value })} style={selectStyle}>
              <option value="">All categories</option>
              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <select value={filters.suburb} onChange={(e) => setFilters({ ...filters, suburb: e.target.value })} style={selectStyle}>
              <option value="">All suburbs</option>
              {SUBURBS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select value={filters.minRating} onChange={(e) => setFilters({ ...filters, minRating: Number(e.target.value) })} style={selectStyle}>
              <option value="0">Any rating</option>
              <option value="4">4.0+ stars</option>
              <option value="4.5">4.5+ stars</option>
              <option value="4.8">4.8+ stars</option>
            </select>
            <select value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })} style={selectStyle}>
              <option value="featured">Featured first</option>
              <option value="rating">Highest rated</option>
              <option value="reviews">Most reviewed</option>
              <option value="price">Lowest price</option>
            </select>
          </div>

          {/* RESULTS */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: 80, background: "var(--white)", borderRadius: 16 }}>
              <Search size={32} color="var(--ink-mute)" />
              <h3 className="serif" style={{ fontSize: 24, marginTop: 16 }}>No results found</h3>
              <p style={{ color: "var(--ink-mute)", marginTop: 8 }}>Try adjusting your filters</p>
              <Btn variant="outline" style={{ marginTop: 20 }} onClick={() => setFilters({ q: "", cat: "", suburb: "", minRating: 0, sort: "featured" })}>
                Clear filters
              </Btn>
            </div>
          ) : (
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24,
            }}>
              {filtered.map((t, i) => (
                <TechCard key={t.id} tech={t} delay={i * 0.05} onClick={() => onNav("tech-profile", { id: t.id })} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const selectStyle = {
  padding: "13px 14px", border: "1.5px solid var(--line)", borderRadius: 10,
  fontSize: 14, background: "var(--white)", color: "var(--ink)", cursor: "pointer",
  outline: "none",
};

// ============================================================================
// TECH PROFILE PAGE
// ============================================================================
const TechProfilePage = ({ tech, onNav, onBook, currentUser, onAddReview }) => {
  const [activeTab, setActiveTab] = useState("portfolio");
  const [lightbox, setLightbox] = useState(null);
  const [reviewModal, setReviewModal] = useState(false);
  const cat = CATEGORIES.find(c => c.id === tech.category);

  return (
    <div style={{ background: "var(--cream)", minHeight: "100vh" }}>
      {/* COVER + AVATAR */}
      <div style={{ position: "relative", height: 280, overflow: "hidden", background: "var(--bone)" }}>
        <img src={tech.cover} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.85)" }} />
        <button onClick={() => onNav("explore")}
          style={{
            position: "absolute", top: 24, left: 24, padding: "10px 18px",
            background: "rgba(255,255,255,0.92)", borderRadius: 999,
            display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 500,
            backdropFilter: "blur(8px)",
          }}>
          <ArrowLeft size={14} /> Back to explore
        </button>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        {/* HEADER */}
        <div className="tech-header" style={{
          display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 28,
          alignItems: "flex-end", marginTop: -80, position: "relative",
        }}>
          <div style={{
            width: 160, height: 160, borderRadius: "50%", overflow: "hidden",
            border: "5px solid var(--cream)", boxShadow: "var(--shadow-md)",
            background: "var(--white)"
          }}>
            <img src={tech.avatar} alt={tech.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ paddingBottom: 12, flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8, flexWrap: "wrap" }}>
              {tech.verified && <Badge color="ink" icon={Verified}>Verified Pro</Badge>}
              {tech.featured && <Badge color="gold" icon={Crown}>Featured</Badge>}
            </div>
            <h1 className="serif" style={{ fontSize: "clamp(28px, 4.5vw, 52px)", fontWeight: 500, lineHeight: 1.05 }}>{tech.name}</h1>
            <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 12, flexWrap: "wrap", color: "var(--ink-mute)", fontSize: 14 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {cat?.Icon && <cat.Icon size={14} color={cat.color} />}{cat?.label}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><MapPin size={13} />{tech.suburb}</span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Award size={13} />{tech.yearsExperience}+ years</span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Stars value={Math.round(tech.rating)} />
                <strong style={{ color: "var(--ink)" }}>{tech.rating}</strong>
                <span>({tech.reviewCount} reviews)</span>
              </span>
            </div>
          </div>
          <div className="tech-header-actions" style={{ paddingBottom: 12, display: "flex", gap: 10 }}>
            <Btn variant="outline" icon={Heart}>Save</Btn>
            <Btn variant="primary" icon={Calendar} onClick={() => onBook(tech)}>Book now</Btn>
          </div>
        </div>

        {/* BIO */}
        <p style={{
          fontSize: 17, color: "var(--ink-soft)", lineHeight: 1.7,
          marginTop: 32, maxWidth: 720
        }}>{tech.bio}</p>

        {/* CONTACT STRIP */}
        <div style={{
          display: "flex", flexWrap: "wrap", gap: 12, marginTop: 28, marginBottom: 40
        }}>
          <ContactPill icon={Phone} label={tech.phone} />
          <ContactPill icon={Clock} label={tech.hours} />
          {tech.instagram && <ContactPill icon={Instagram} label={tech.instagram} />}
        </div>

        {/* TABS */}
        <div style={{
          display: "flex", gap: 32, borderBottom: "1px solid var(--line-soft)",
          marginBottom: 32, overflowX: "auto"
        }}>
          {[
            ["portfolio", "Portfolio", tech.portfolio.length],
            ["services", "Services", tech.services.length],
            ["reviews", "Reviews", tech.reviewCount],
          ].map(([k, label, n]) => (
            <button key={k} onClick={() => setActiveTab(k)}
              style={{
                padding: "16px 0", fontSize: 15, fontWeight: 500,
                color: activeTab === k ? "var(--ink)" : "var(--ink-mute)",
                borderBottom: activeTab === k ? "2px solid var(--ink)" : "2px solid transparent",
                whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 8,
              }}>
              {label}
              <span style={{
                fontSize: 11, padding: "2px 8px", borderRadius: 999,
                background: "var(--bone)", color: "var(--ink-mute)"
              }}>{n}</span>
            </button>
          ))}
        </div>

        {/* TAB CONTENT */}
        <div style={{ paddingBottom: 80 }}>
          {activeTab === "portfolio" && (
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 12,
            }}>
              {tech.portfolio.map((src, i) => (
                <button key={i} onClick={() => setLightbox(src)} className="hover-lift"
                  style={{ aspectRatio: "1/1", borderRadius: 14, overflow: "hidden", padding: 0, border: "none" }}>
                  <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </button>
              ))}
            </div>
          )}

          {activeTab === "services" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              {tech.services.map((s, i) => (
                <div key={i} style={{
                  background: "var(--white)", borderRadius: 14, padding: 24,
                  border: "1px solid var(--line-soft)",
                  display: "flex", flexDirection: "column", gap: 12
                }}>
                  <div>
                    <h3 className="serif" style={{ fontSize: 22, fontWeight: 500 }}>{s.name}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6, color: "var(--ink-mute)", fontSize: 13 }}>
                      <Clock3 size={12} />{formatDuration(s.duration)}
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto", paddingTop: 12, borderTop: "1px solid var(--line-soft)" }}>
                    <span className="serif" style={{ fontSize: 28, fontWeight: 500 }}>{formatPrice(s.price)}</span>
                    <Btn size="sm" onClick={() => onBook(tech, s)}>Book</Btn>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "reviews" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24 }}>
              <div style={{
                background: "var(--white)", borderRadius: 16, padding: 28,
                border: "1px solid var(--line-soft)",
                display: "grid", gridTemplateColumns: "auto 1fr", gap: 32, alignItems: "center"
              }}>
                <div style={{ textAlign: "center" }}>
                  <div className="serif" style={{ fontSize: 64, fontWeight: 500, lineHeight: 1, color: "var(--ink)" }}>{tech.rating}</div>
                  <Stars value={Math.round(tech.rating)} size={18} />
                  <div style={{ fontSize: 13, color: "var(--ink-mute)", marginTop: 6 }}>{tech.reviewCount} reviews</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {[5, 4, 3, 2, 1].map(n => {
                    const count = tech.reviews.filter(r => r.rating === n).length;
                    const pct = tech.reviews.length ? (count / tech.reviews.length) * 100 : 0;
                    return (
                      <div key={n} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13 }}>
                        <span style={{ width: 14 }}>{n}</span>
                        <Star size={12} fill="var(--gold)" color="var(--gold)" />
                        <div style={{ flex: 1, height: 6, background: "var(--bone)", borderRadius: 999, overflow: "hidden" }}>
                          <div style={{ width: `${pct}%`, height: "100%", background: "var(--gold)" }} />
                        </div>
                        <span style={{ color: "var(--ink-mute)", width: 24, textAlign: "right" }}>{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {currentUser && currentUser.role === "customer" && (
                <Btn variant="outline" icon={Plus} style={{ alignSelf: "flex-start" }} onClick={() => setReviewModal(true)}>Write a review</Btn>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {tech.reviews.map(r => (
                  <div key={r.id} style={{
                    background: "var(--white)", borderRadius: 14, padding: 24,
                    border: "1px solid var(--line-soft)"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{
                          width: 40, height: 40, borderRadius: "50%", background: "var(--bone)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 14, fontWeight: 600, color: "var(--ink-soft)"
                        }}>{r.customer.charAt(0)}</div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{r.customer}</div>
                          <div style={{ fontSize: 12, color: "var(--ink-mute)" }}>{formatDate(r.date)}</div>
                        </div>
                      </div>
                      <Stars value={r.rating} />
                    </div>
                    <p style={{ color: "var(--ink-soft)", lineHeight: 1.6 }}>{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* LIGHTBOX */}
      {lightbox && (
        <div onClick={() => setLightbox(null)}
          style={{
            position: "fixed", inset: 0, background: "rgba(26,22,20,0.92)", zIndex: 1000,
            display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
            animation: "fadeIn 0.2s ease-out"
          }}>
          <img src={lightbox} alt="" style={{ maxWidth: "100%", maxHeight: "100%", borderRadius: 8 }} />
          <button onClick={() => setLightbox(null)} style={{ position: "absolute", top: 24, right: 24, color: "var(--cream)", padding: 8 }}>
            <X size={28} />
          </button>
        </div>
      )}

      <ReviewModal
        open={reviewModal}
        onClose={() => setReviewModal(false)}
        techName={tech.name}
        onSubmit={(rating, text) => {
          onAddReview(tech.id, { rating, text });
          setReviewModal(false);
        }}
      />

    </div>
  );
};

const ContactPill = ({ icon: Icon, label }) => (
  <div style={{
    padding: "10px 16px", background: "var(--white)", borderRadius: 999,
    border: "1px solid var(--line-soft)", display: "flex", alignItems: "center", gap: 8,
    fontSize: 13, color: "var(--ink-soft)"
  }}>
    <Icon size={14} color="var(--ink-mute)" />{label}
  </div>
);

const ReviewModal = ({ open, onClose, techName, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");

  return (
    <Modal open={open} onClose={onClose}>
      <h2 className="serif" style={{ fontSize: 32, fontWeight: 500, marginBottom: 8 }}>
        Rate <span className="italic-serif">{techName}</span>
      </h2>
      <p style={{ color: "var(--ink-mute)", marginBottom: 24 }}>Share your experience to help others.</p>
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: "var(--ink-mute)", letterSpacing: "0.04em", textTransform: "uppercase", display: "block", marginBottom: 10 }}>
          Your rating
        </label>
        <Stars value={rating} interactive onChange={setRating} size={32} />
      </div>
      <Textarea
        label="Your review"
        placeholder="What stood out about this experience?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "flex-end" }}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn variant="primary" disabled={!rating || !text} onClick={() => onSubmit(rating, text)}>Submit review</Btn>
      </div>
    </Modal>
  );
};

// ============================================================================
// BOOKING FLOW
// ============================================================================
const BookingFlow = ({ tech, prefillService, onClose, onConfirm }) => {
  const [step, setStep] = useState(1);
  const [service, setService] = useState(prefillService || null);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [notes, setNotes] = useState("");

  const next = () => setStep(s => s + 1);
  const prev = () => setStep(s => s - 1);

  const dates = Array.from({ length: 7 }, (_, i) => addDays(i));

  return (
    <Modal open={true} onClose={onClose} maxWidth={680}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <Badge color="cream">Step {step} of 4</Badge>
        <button onClick={onClose}><X size={20} /></button>
      </div>
      <h2 className="serif" style={{ fontSize: 36, fontWeight: 500, lineHeight: 1, marginBottom: 8 }}>
        Book with <span className="italic-serif">{tech.name}</span>
      </h2>
      <p style={{ color: "var(--ink-mute)", marginBottom: 28 }}>
        {step === 1 && "Choose a service"}
        {step === 2 && "Pick a date"}
        {step === 3 && "Choose your time"}
        {step === 4 && "Confirm your booking"}
      </p>

      {/* PROGRESS */}
      <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
        {[1, 2, 3, 4].map(n => (
          <div key={n} style={{
            flex: 1, height: 4, borderRadius: 999,
            background: n <= step ? "var(--ink)" : "var(--line-soft)",
            transition: "background 0.3s"
          }} />
        ))}
      </div>

      {step === 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {tech.services.map((s, i) => (
            <button key={i} onClick={() => setService(s)}
              style={{
                padding: 18, borderRadius: 12, textAlign: "left",
                background: service === s ? "var(--ink)" : "var(--white)",
                color: service === s ? "var(--cream)" : "var(--ink)",
                border: `1.5px solid ${service === s ? "var(--ink)" : "var(--line)"}`,
                display: "flex", justifyContent: "space-between", alignItems: "center",
                transition: "all 0.2s"
              }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 4 }}>{s.name}</div>
                <div style={{ fontSize: 13, opacity: 0.7 }}>{formatDuration(s.duration)}</div>
              </div>
              <span className="serif" style={{ fontSize: 24, fontWeight: 500 }}>{formatPrice(s.price)}</span>
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 10 }}>
          {dates.map(d => (
            <button key={d} onClick={() => setDate(d)}
              style={{
                padding: 16, borderRadius: 12,
                background: date === d ? "var(--ink)" : "var(--white)",
                color: date === d ? "var(--cream)" : "var(--ink)",
                border: `1.5px solid ${date === d ? "var(--ink)" : "var(--line)"}`,
                textAlign: "center", transition: "all 0.2s"
              }}>
              <div style={{ fontSize: 12, opacity: 0.7, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                {new Date(d).toLocaleDateString("en-ZA", { weekday: "short" })}
              </div>
              <div className="serif" style={{ fontSize: 28, fontWeight: 500, lineHeight: 1.1, margin: "4px 0" }}>
                {new Date(d).getDate()}
              </div>
              <div style={{ fontSize: 11, opacity: 0.7 }}>
                {new Date(d).toLocaleDateString("en-ZA", { month: "short" })}
              </div>
            </button>
          ))}
        </div>
      )}

      {step === 3 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: 10 }}>
          {TIME_SLOTS.map(t => {
            const taken = Math.random() < 0.25 && t !== time;
            return (
              <button key={t}
                disabled={taken}
                onClick={() => setTime(t)}
                style={{
                  padding: 16, borderRadius: 12,
                  background: time === t ? "var(--ink)" : taken ? "var(--bone)" : "var(--white)",
                  color: time === t ? "var(--cream)" : taken ? "var(--ink-mute)" : "var(--ink)",
                  border: `1.5px solid ${time === t ? "var(--ink)" : "var(--line)"}`,
                  textAlign: "center", fontSize: 16, fontWeight: 500,
                  opacity: taken ? 0.5 : 1,
                  cursor: taken ? "not-allowed" : "pointer",
                  textDecoration: taken ? "line-through" : "none",
                  transition: "all 0.2s"
                }}>
                {t}
              </button>
            );
          })}
        </div>
      )}

      {step === 4 && (
        <div>
          <div style={{
            background: "var(--bone)", borderRadius: 16, padding: 24, marginBottom: 20
          }}>
            <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 20, paddingBottom: 20, borderBottom: "1px solid var(--line)" }}>
              <img src={tech.avatar} alt="" style={{ width: 56, height: 56, borderRadius: "50%" }} />
              <div>
                <div className="serif" style={{ fontSize: 20, fontWeight: 500 }}>{tech.name}</div>
                <div style={{ fontSize: 13, color: "var(--ink-mute)" }}>{tech.suburb}</div>
              </div>
            </div>
            {[
              ["Service", service?.name],
              ["Date", formatDay(date)],
              ["Time", time],
              ["Duration", formatDuration(service?.duration || 0)],
            ].map(([label, val]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: 14 }}>
                <span style={{ color: "var(--ink-mute)" }}>{label}</span>
                <span style={{ fontWeight: 500 }}>{val}</span>
              </div>
            ))}
            <div style={{
              display: "flex", justifyContent: "space-between", marginTop: 16, paddingTop: 16,
              borderTop: "1px solid var(--line)"
            }}>
              <span style={{ fontSize: 16 }}>Total</span>
              <span className="serif" style={{ fontSize: 28, fontWeight: 500 }}>{formatPrice(service?.price || 0)}</span>
            </div>
          </div>
          <Textarea
            label="Notes for the pro (optional)"
            placeholder="Any preferences, allergies, or details we should know"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      )}

      <div style={{ display: "flex", gap: 10, marginTop: 28, justifyContent: "space-between" }}>
        {step > 1 ? (
          <Btn variant="ghost" icon={ChevronLeft} onClick={prev}>Back</Btn>
        ) : <div />}
        {step < 4 ? (
          <Btn
            variant="primary"
            iconRight={ChevronRight}
            disabled={(step === 1 && !service) || (step === 2 && !date) || (step === 3 && !time)}
            onClick={next}
          >Continue</Btn>
        ) : (
          <Btn variant="primary" icon={Check} onClick={() => onConfirm({ tech, service, date, time, notes })}>
            Confirm booking
          </Btn>
        )}
      </div>
    </Modal>
  );
};

// ============================================================================
// AUTH MODAL
// ============================================================================
const AuthModal = ({ open, mode: initialMode, onClose, onAuth }) => {
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState("customer");
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [showPwd, setShowPwd] = useState(false);

  useEffect(() => { setMode(initialMode); }, [initialMode]);

  const submit = () => {
    if (mode === "register" && !form.name) return;
    if (!form.email || !form.password) return;
    onAuth({
      id: `u${Date.now()}`,
      name: form.name || form.email.split("@")[0],
      email: form.email,
      role,
      phone: form.phone,
      _mode: mode,
    });
  };

  return (
    <Modal open={open} onClose={onClose} maxWidth={460}>
      <div style={{ marginBottom: 24 }}>
        <Logo size={28} />
      </div>
      <h2 className="serif" style={{ fontSize: 36, fontWeight: 500, lineHeight: 1, marginBottom: 8 }}>
        {mode === "login" ? "Welcome back" : "Join the network"}
      </h2>
      <p style={{ color: "var(--ink-mute)", marginBottom: 24 }}>
        {mode === "login" ? "Sign in to continue your beauty journey." : "Create an account to get started."}
      </p>

      {mode === "register" && (
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: "var(--ink-mute)", letterSpacing: "0.04em", textTransform: "uppercase", display: "block", marginBottom: 10 }}>
            I am a
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[["customer", "Customer", "Looking for beauty pros"], ["tech", "Beauty Pro", "Offering services"]].map(([r, label, desc]) => (
              <button key={r} onClick={() => setRole(r)}
                style={{
                  padding: 16, borderRadius: 12, textAlign: "left",
                  background: role === r ? "var(--ink)" : "var(--white)",
                  color: role === r ? "var(--cream)" : "var(--ink)",
                  border: `1.5px solid ${role === r ? "var(--ink)" : "var(--line)"}`,
                  transition: "all 0.2s"
                }}>
                <div style={{ fontWeight: 500, marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 12, opacity: 0.7 }}>{desc}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {mode === "register" && (
          <>
            <Input label="Full name" icon={User} placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="Phone" icon={Phone} placeholder="+27 ..." value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </>
        )}
        <Input label="Email" icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <div style={{ position: "relative" }}>
          <Input label="Password" icon={Lock} type={showPwd ? "text" : "password"} placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button onClick={() => setShowPwd(!showPwd)} style={{ position: "absolute", right: 12, top: 32, color: "var(--ink-mute)" }}>
            {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      <Btn variant="primary" onClick={submit} style={{ width: "100%", marginTop: 24 }}>
        {mode === "login" ? "Sign in" : "Create account"}
      </Btn>

      <div style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: "var(--ink-mute)" }}>
        {mode === "login" ? "New to StyleConnect?" : "Already a member?"}{" "}
        <button onClick={() => setMode(mode === "login" ? "register" : "login")}
          style={{ color: "var(--ink)", fontWeight: 500, textDecoration: "underline", textUnderlineOffset: 3 }}>
          {mode === "login" ? "Create an account" : "Sign in"}
        </button>
      </div>
    </Modal>
  );
};

// ============================================================================
// HOW IT WORKS PAGE
// ============================================================================
const HowItWorksPage = ({ onNav }) => (
  <div style={{ background: "var(--cream)", minHeight: "100vh" }}>
    <section className="grain" style={{ padding: "80px 24px 60px", background: "linear-gradient(180deg, var(--cream) 0%, var(--bone) 100%)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <Badge color="cream">For customers</Badge>
        <h1 className="serif" style={{ fontSize: "clamp(44px, 7vw, 80px)", fontWeight: 500, marginTop: 20, lineHeight: 1 }}>
          Booking your <span className="italic-serif" style={{ color: "var(--gold-deep)" }}>glow up</span>,
          <br/>simplified.
        </h1>
        <p style={{ fontSize: 18, color: "var(--ink-soft)", maxWidth: 600, margin: "24px auto 0", lineHeight: 1.6 }}>
          From discovery to that fresh-out-the-chair feeling — here's how StyleConnect works.
        </p>
      </div>
    </section>

    <section style={{ padding: "60px 24px 100px", maxWidth: 1100, margin: "0 auto" }}>
      {[
        { n: "01", t: "Discover trusted pros", d: "Search by service type, suburb, or rating. Filter to find exactly who you need — from braid specialists in Mamelodi to bridal MUAs in Lynnwood. Every pro is verified, with real portfolios from real clients.", img: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg-d%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%220%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%231A1614%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230F0C0A%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg-d%29%22%2F%3E%20%3Cg%20opacity%3D%220.4%22%3E%20%3Crect%20x%3D%2260%22%20y%3D%2280%22%20width%3D%22160%22%20height%3D%22200%22%20rx%3D%228%22%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.1%22%2F%3E%20%3Crect%20x%3D%22240%22%20y%3D%22120%22%20width%3D%22160%22%20height%3D%22200%22%20rx%3D%228%22%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.15%22%2F%3E%20%3Crect%20x%3D%22420%22%20y%3D%2260%22%20width%3D%22160%22%20height%3D%22200%22%20rx%3D%228%22%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.1%22%2F%3E%20%3Crect%20x%3D%22600%22%20y%3D%22100%22%20width%3D%22160%22%20height%3D%22200%22%20rx%3D%228%22%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.12%22%2F%3E%20%3Ccircle%20cx%3D%22140%22%20cy%3D%22160%22%20r%3D%2236%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.5%22%2F%3E%20%3Ccircle%20cx%3D%22320%22%20cy%3D%22200%22%20r%3D%2236%22%20fill%3D%22%23B8654F%22%20opacity%3D%220.5%22%2F%3E%20%3Ccircle%20cx%3D%22500%22%20cy%3D%22140%22%20r%3D%2236%22%20fill%3D%22%23E8C896%22%20opacity%3D%220.5%22%2F%3E%20%3Ccircle%20cx%3D%22680%22%20cy%3D%22180%22%20r%3D%2236%22%20fill%3D%22%235A3A4A%22%20opacity%3D%220.5%22%2F%3E%20%3C%2Fg%3E%20%3Cg%3E%20%3Crect%20x%3D%22300%22%20y%3D%22220%22%20width%3D%22200%22%20height%3D%22240%22%20rx%3D%2214%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Crect%20x%3D%22300%22%20y%3D%22220%22%20width%3D%22200%22%20height%3D%22240%22%20rx%3D%2214%22%20fill%3D%22none%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%20%3Ccircle%20cx%3D%22400%22%20cy%3D%22290%22%20r%3D%2244%22%20fill%3D%22%23C8975B%22%2F%3E%20%3Ctext%20x%3D%22400%22%20y%3D%22298%22%20text-anchor%3D%22middle%22%20font-family%3D%22serif%22%20font-size%3D%2232%22%20fill%3D%22%23F2EBE0%22%20font-style%3D%22italic%22%3EL%3C%2Ftext%3E%20%3Ctext%20x%3D%22400%22%20y%3D%22370%22%20text-anchor%3D%22middle%22%20font-family%3D%22serif%22%20font-size%3D%2220%22%20fill%3D%22%231A1614%22%20font-weight%3D%22500%22%3ELerato%20D.%3C%2Ftext%3E%20%3Ctext%20x%3D%22400%22%20y%3D%22392%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2213%22%20fill%3D%22%231A1614%22%20opacity%3D%220.6%22%3EBraids%20%C2%B7%20Menlyn%3C%2Ftext%3E%20%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%28440%2C300%29%22%3E%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2280%22%20fill%3D%22none%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%228%22%2F%3E%20%3Ccircle%20cx%3D%220%22%20cy%3D%220%22%20r%3D%2280%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.08%22%2F%3E%20%3Cline%20x1%3D%2258%22%20y1%3D%2258%22%20x2%3D%22120%22%20y2%3D%22120%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%2214%22%20stroke-linecap%3D%22round%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2260%22%20y%3D%22560%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%20opacity%3D%220.85%22%3E%E2%80%94%20search%20%C2%B7%20filter%20%C2%B7%20find%20your%20match%3C%2Ftext%3E%20%3C%2Fsvg%3E" },
        { n: "02", t: "Compare honest reviews", d: "Read verified reviews from customers who actually booked through StyleConnect. See average ratings, recent feedback, and detailed star breakdowns. No fake reviews. No paid placements.", img: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg-r%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%220%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%235A3A4A%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230F0C0A%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg-r%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28400%2C200%29%22%3E%20%3Ctext%20x%3D%220%22%20y%3D%220%22%20text-anchor%3D%22middle%22%20font-family%3D%22serif%22%20font-size%3D%22110%22%20font-weight%3D%22500%22%20fill%3D%22%23F2EBE0%22%3E4.9%3C%2Ftext%3E%20%3Cg%20transform%3D%22translate%28-110%2C30%29%22%20fill%3D%22%23C8975B%22%3E%20%3Cpolygon%20points%3D%2220%2C0%2024.7%2C15.3%2040%2C15.3%2027.6%2C24.5%2032.4%2C39.8%2020%2C30.6%207.6%2C39.8%2012.4%2C24.5%200%2C15.3%2015.3%2C15.3%22%2F%3E%20%3Cpolygon%20points%3D%2265%2C0%2069.7%2C15.3%2085%2C15.3%2072.6%2C24.5%2077.4%2C39.8%2065%2C30.6%2052.6%2C39.8%2057.4%2C24.5%2045%2C15.3%2060.3%2C15.3%22%2F%3E%20%3Cpolygon%20points%3D%22110%2C0%20114.7%2C15.3%20130%2C15.3%20117.6%2C24.5%20122.4%2C39.8%20110%2C30.6%2097.6%2C39.8%20102.4%2C24.5%2090%2C15.3%20105.3%2C15.3%22%2F%3E%20%3Cpolygon%20points%3D%22155%2C0%20159.7%2C15.3%20175%2C15.3%20162.6%2C24.5%20167.4%2C39.8%20155%2C30.6%20142.6%2C39.8%20147.4%2C24.5%20135%2C15.3%20150.3%2C15.3%22%2F%3E%20%3Cpolygon%20points%3D%22200%2C0%20204.7%2C15.3%20220%2C15.3%20207.6%2C24.5%20212.4%2C39.8%20200%2C30.6%20187.6%2C39.8%20192.4%2C24.5%20180%2C15.3%20195.3%2C15.3%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%220%22%20y%3D%2280%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2214%22%20fill%3D%22%23F2EBE0%22%20opacity%3D%220.7%22%20letter-spacing%3D%223%22%3E2%2C341%20VERIFIED%20REVIEWS%3C%2Ftext%3E%20%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%2880%2C340%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22320%22%20height%3D%22160%22%20rx%3D%2214%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Ctext%20x%3D%2220%22%20y%3D%2262%22%20font-family%3D%22serif%22%20font-size%3D%2215%22%20fill%3D%22%231A1614%22%20font-style%3D%22italic%22%3E%22Best%20fade%20I%27ve%20ever%20had.%3C%2Ftext%3E%20%3Ctext%20x%3D%2220%22%20y%3D%2282%22%20font-family%3D%22serif%22%20font-size%3D%2215%22%20fill%3D%22%231A1614%22%20font-style%3D%22italic%22%3EWorth%20every%20rand.%22%3C%2Ftext%3E%20%3Cg%20transform%3D%22translate%2820%2C108%29%22%3E%20%3Ccircle%20cx%3D%2214%22%20cy%3D%2214%22%20r%3D%2214%22%20fill%3D%22%23B8654F%22%2F%3E%20%3Ctext%20x%3D%2214%22%20y%3D%2219%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2211%22%20fill%3D%22%23F2EBE0%22%20font-weight%3D%22600%22%3EM%3C%2Ftext%3E%20%3Ctext%20x%3D%2238%22%20y%3D%2218%22%20font-family%3D%22sans-serif%22%20font-size%3D%2213%22%20fill%3D%22%231A1614%22%3EMpho%20%C2%B7%202%20days%20ago%3C%2Ftext%3E%20%3C%2Fg%3E%20%3C%2Fg%3E%20%3C%2Fsvg%3E" },
        { n: "03", t: "Book in 30 seconds", d: "Pick a service, choose a date and time slot, and confirm. The pro is notified instantly. No phone tag, no awkward DMs, no guessing prices.", img: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg-b%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%220%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23B8654F%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%235A2F20%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg-b%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28220%2C60%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22360%22%20height%3D%22500%22%20rx%3D%2240%22%20fill%3D%22%230F0C0A%22%2F%3E%20%3Crect%20x%3D%2210%22%20y%3D%2210%22%20width%3D%22340%22%20height%3D%22480%22%20rx%3D%2232%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Ctext%20x%3D%22180%22%20y%3D%2280%22%20text-anchor%3D%22middle%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%231A1614%22%20font-style%3D%22italic%22%3EChoose%20a%20date%3C%2Ftext%3E%20%3Cg%20transform%3D%22translate%280%2C220%29%22%3E%20%3Ccircle%20cx%3D%2250%22%20cy%3D%22-6%22%20r%3D%2220%22%20fill%3D%22%23C8975B%22%2F%3E%20%3Ctext%20x%3D%2250%22%20y%3D%220%22%20text-anchor%3D%22middle%22%20fill%3D%22%23F2EBE0%22%20font-weight%3D%22600%22%20font-family%3D%22serif%22%20font-size%3D%2216%22%3E15%3C%2Ftext%3E%20%3C%2Fg%3E%20%3Crect%20x%3D%22130%22%20y%3D%22335%22%20width%3D%2280%22%20height%3D%2236%22%20rx%3D%228%22%20fill%3D%22%23C8975B%22%2F%3E%20%3Ctext%20x%3D%22170%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2213%22%20fill%3D%22%23F2EBE0%22%20font-weight%3D%22600%22%3E10%3A30%3C%2Ftext%3E%20%3Crect%20x%3D%2240%22%20y%3D%22430%22%20width%3D%22280%22%20height%3D%2250%22%20rx%3D%2225%22%20fill%3D%22%231A1614%22%2F%3E%20%3Ctext%20x%3D%22180%22%20y%3D%22461%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2214%22%20fill%3D%22%23F2EBE0%22%20font-weight%3D%22600%22%20letter-spacing%3D%222%22%3ECONFIRM%20BOOKING%3C%2Ftext%3E%20%3C%2Fg%3E%20%3C%2Fsvg%3E" },
        { n: "04", t: "Show up & glow up", d: "Get the look. Tip your pro. Then leave a quick review to help the next person find their match. Build your booking history in your account.", img: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg-g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%220%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%234A5A3E%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%232F3A28%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22glow%22%20cx%3D%2250%25%22%20cy%3D%2240%25%22%20r%3D%2250%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23E8C896%22%20stop-opacity%3D%220.4%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23E8C896%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg-g%29%22%2F%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23glow%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28400%2C300%29%22%3E%20%3Cpath%20d%3D%22M-180%2C-80%20Q-220%2C-220%20-80%2C-260%20Q0%2C-280%2080%2C-260%20Q220%2C-220%20180%2C-80%20Q200%2C-30%20180%2C40%20L130%2C80%20Q100%2C40%2080%2C0%20Q0%2C-20%20-80%2C0%20Q-100%2C40%20-130%2C80%20L-180%2C40%20Q-200%2C-30%20-180%2C-80%20Z%22%20fill%3D%22%231A1614%22%2F%3E%20%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22130%22%20ry%3D%22170%22%20fill%3D%22%23A67855%22%2F%3E%20%3Cellipse%20cx%3D%22-45%22%20cy%3D%22-30%22%20rx%3D%2220%22%20ry%3D%229%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Cellipse%20cx%3D%2245%22%20cy%3D%22-30%22%20rx%3D%2220%22%20ry%3D%229%22%20fill%3D%22%23F2EBE0%22%2F%3E%20%3Ccircle%20cx%3D%22-45%22%20cy%3D%22-30%22%20r%3D%227%22%20fill%3D%22%231A1614%22%2F%3E%20%3Ccircle%20cx%3D%2245%22%20cy%3D%22-30%22%20r%3D%227%22%20fill%3D%22%231A1614%22%2F%3E%20%3Cellipse%20cx%3D%22-45%22%20cy%3D%22-46%22%20rx%3D%2224%22%20ry%3D%226%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.5%22%2F%3E%20%3Cellipse%20cx%3D%2245%22%20cy%3D%22-46%22%20rx%3D%2224%22%20ry%3D%226%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.5%22%2F%3E%20%3Cpath%20d%3D%22M-65%2C-58%20Q-45%2C-66%20-25%2C-58%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%224%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3Cpath%20d%3D%22M25%2C-58%20Q45%2C-66%2065%2C-58%22%20stroke%3D%22%231A1614%22%20stroke-width%3D%224%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%20%3Cpath%20d%3D%22M-32%2C55%20Q-18%2C42%200%2C48%20Q18%2C42%2032%2C55%20Q18%2C68%200%2C66%20Q-18%2C68%20-32%2C55%20Z%22%20fill%3D%22%23C44569%22%2F%3E%20%3Cellipse%20cx%3D%22-75%22%20cy%3D%2220%22%20rx%3D%2222%22%20ry%3D%2214%22%20fill%3D%22%23E89098%22%20opacity%3D%220.5%22%2F%3E%20%3Cellipse%20cx%3D%2275%22%20cy%3D%2220%22%20rx%3D%2222%22%20ry%3D%2214%22%20fill%3D%22%23E89098%22%20opacity%3D%220.5%22%2F%3E%20%3C%2Fg%3E%20%3Cg%20fill%3D%22%23E8C896%22%3E%20%3Cg%20transform%3D%22translate%28180%2C150%29%22%3E%3Cpath%20d%3D%22M0%2C-20%20L4%2C-4%20L20%2C0%20L4%2C4%20L0%2C20%20L-4%2C4%20L-20%2C0%20L-4%2C-4%20Z%22%2F%3E%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%28620%2C170%29%22%3E%3Cpath%20d%3D%22M0%2C-15%20L3%2C-3%20L15%2C0%20L3%2C3%20L0%2C15%20L-3%2C3%20L-15%2C0%20L-3%2C-3%20Z%22%2F%3E%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%28150%2C400%29%22%3E%3Cpath%20d%3D%22M0%2C-12%20L2.5%2C-2.5%20L12%2C0%20L2.5%2C2.5%20L0%2C12%20L-2.5%2C2.5%20L-12%2C0%20L-2.5%2C-2.5%20Z%22%2F%3E%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%28660%2C430%29%22%3E%3Cpath%20d%3D%22M0%2C-18%20L3.5%2C-3.5%20L18%2C0%20L3.5%2C3.5%20L0%2C18%20L-3.5%2C3.5%20L-18%2C0%20L-3.5%2C-3.5%20Z%22%2F%3E%3C%2Fg%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%22400%22%20y%3D%22540%22%20text-anchor%3D%22middle%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23E8C896%22%20font-style%3D%22italic%22%20opacity%3D%220.9%22%3E%E2%80%94%20glow%20up%20complete%3C%2Ftext%3E%20%3C%2Fsvg%3E" },
      ].map((step, i) => (
        <div key={i} style={{
          display: "grid", gridTemplateColumns: i % 2 ? "1fr 1fr" : "1fr 1fr", gap: 64,
          alignItems: "center", marginBottom: 100
        }} className="anim-fade-up">
          <div style={{ order: i % 2 ? 2 : 1 }}>
            <div className="serif italic-serif" style={{ fontSize: 80, color: "var(--gold)", lineHeight: 1, opacity: 0.6 }}>{step.n}</div>
            <h2 className="serif" style={{ fontSize: 44, fontWeight: 500, lineHeight: 1, marginTop: 16, marginBottom: 20 }}>{step.t}</h2>
            <p style={{ fontSize: 17, color: "var(--ink-soft)", lineHeight: 1.7 }}>{step.d}</p>
          </div>
          <div style={{ order: i % 2 ? 1 : 2, aspectRatio: "4/3", borderRadius: 20, overflow: "hidden" }}>
            <img src={step.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      ))}

      <div style={{
        textAlign: "center", padding: "60px 32px", background: "var(--ink)",
        color: "var(--cream)", borderRadius: 28
      }}>
        <h2 className="serif" style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 500, lineHeight: 1.1, marginBottom: 16 }}>
          Ready to find your <span className="italic-serif" style={{ color: "var(--gold)" }}>person</span>?
        </h2>
        <p style={{ color: "var(--line)", maxWidth: 480, margin: "0 auto 28px", fontSize: 16 }}>
          Hundreds of Pretoria's best beauty pros are waiting.
        </p>
        <Btn variant="gold" size="lg" iconRight={ArrowRight} onClick={() => onNav("explore")}>Start exploring</Btn>
      </div>
    </section>
  </div>
);

// ============================================================================
// FOR PROS PAGE
// ============================================================================
const ForProsPage = ({ onNav, onSignIn }) => (
  <div style={{ background: "var(--cream)", minHeight: "100vh" }}>
    <section style={{
      padding: "80px 24px 60px",
      background: "linear-gradient(135deg, var(--ink) 0%, var(--ink-soft) 100%)",
      color: "var(--cream)"
    }} className="grain">
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <Badge color="gold">For Beauty Professionals</Badge>
        <h1 className="serif" style={{ fontSize: "clamp(44px, 7vw, 80px)", fontWeight: 500, marginTop: 24, lineHeight: 1, color: "var(--cream)" }}>
          Your craft.
          <br/>
          <span className="italic-serif" style={{ color: "var(--gold)" }}>Your business.</span>
          <br/>
          Amplified.
        </h1>
        <p style={{ fontSize: 19, color: "var(--line)", maxWidth: 620, margin: "28px auto 36px", lineHeight: 1.6 }}>
          Join Pretoria's fastest-growing community of beauty pros. Get discovered, fill your book, and grow on your own terms.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Btn variant="gold" size="lg" iconRight={ArrowRight} onClick={() => onSignIn("register")}>Apply to join</Btn>
          <Btn variant="ghost" size="lg" style={{ color: "var(--cream)", border: "1.5px solid var(--cream)" }} onClick={() => onNav("explore")}>See the platform</Btn>
        </div>
      </div>
    </section>

    {/* BENEFITS GRID */}
    <section style={{ padding: "80px 24px", maxWidth: 1320, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 500, lineHeight: 1 }}>
          Built for <span className="italic-serif" style={{ color: "var(--gold-deep)" }}>your hustle</span>
        </h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
        {[
          { i: TrendingUp, t: "Profile insights", d: "See views, clicks, and which photos perform best." },
          { i: Calendar, t: "Smart calendar", d: "Manage bookings, block off time, set your hours." },
          { i: Star, t: "Verified reviews", d: "Build trust with reviews from real bookings." },
          { i: Users, t: "Client management", d: "Repeat clients, contact info, booking history." },
          { i: BarChart3, t: "Earnings dashboard", d: "Track revenue, busiest days, top services." },
          { i: DollarSign, t: "0% for 90 days", d: "No commission for the first 90 days. Just sign up and earn." },
        ].map((b, i) => (
          <div key={i} className="hover-lift anim-fade-up" style={{
            padding: 32, background: "var(--white)", borderRadius: 20,
            border: "1px solid var(--line-soft)", animationDelay: `${i * 0.06}s`
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12, background: "var(--bone)",
              display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18
            }}>
              <b.i size={22} color="var(--gold-deep)" />
            </div>
            <h3 className="serif" style={{ fontSize: 22, fontWeight: 500, marginBottom: 10 }}>{b.t}</h3>
            <p style={{ color: "var(--ink-soft)", lineHeight: 1.6, fontSize: 14 }}>{b.d}</p>
          </div>
        ))}
      </div>
    </section>

    {/* PRICING */}
    <section style={{ padding: "60px 24px 100px", background: "var(--bone)" }} className="grain">
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <Badge color="cream">Simple pricing</Badge>
          <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 500, marginTop: 16, lineHeight: 1 }}>
            Start free. <span className="italic-serif" style={{ color: "var(--gold-deep)" }}>Grow when you're ready.</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {[
            { t: "Starter", p: "Free", d: "Forever free", f: ["Profile + portfolio (8 images)", "Up to 10 bookings/month", "Customer reviews", "Basic insights"], variant: "white" },
            { t: "Pro", p: "R249", d: "/month", f: ["Everything in Starter", "Unlimited portfolio + bookings", "Featured placement (1x/week)", "Advanced analytics", "Priority support"], variant: "gold", featured: true },
            { t: "Studio", p: "R499", d: "/month", f: ["Everything in Pro", "Multi-staff support (up to 5)", "Custom branding", "API access", "Dedicated account manager"], variant: "white" },
          ].map((plan, i) => (
            <div key={i} style={{
              padding: 36, borderRadius: 20, position: "relative",
              background: plan.variant === "gold" ? "var(--ink)" : "var(--white)",
              color: plan.variant === "gold" ? "var(--cream)" : "var(--ink)",
              border: plan.variant === "gold" ? "none" : "1px solid var(--line-soft)",
              transform: plan.featured ? "scale(1.03)" : "scale(1)",
              boxShadow: plan.featured ? "var(--shadow-lg)" : "none"
            }}>
              {plan.featured && (
                <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)" }}>
                  <Badge color="gold" icon={Crown}>Most Popular</Badge>
                </div>
              )}
              <h3 className="serif" style={{ fontSize: 28, fontWeight: 500, marginBottom: 8 }}>{plan.t}</h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 24 }}>
                <span className="serif" style={{ fontSize: 48, fontWeight: 500 }}>{plan.p}</span>
                <span style={{ fontSize: 14, opacity: 0.7 }}>{plan.d}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
                {plan.f.map((feat, j) => (
                  <div key={j} style={{ display: "flex", gap: 10, fontSize: 14, alignItems: "flex-start" }}>
                    <Check size={16} color={plan.variant === "gold" ? "var(--gold)" : "var(--gold-deep)"} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
              <Btn
                variant={plan.variant === "gold" ? "gold" : "outline"}
                style={{ width: "100%" }}
                onClick={() => onSignIn("register")}
              >
                Get started
              </Btn>
            </div>
          ))}
        </div>
      </div>
    </section>

  </div>
);

// ============================================================================
// FOOTER
// ============================================================================
const Footer = () => (
  <footer style={{
    background: "var(--ink)", color: "var(--cream)", padding: "60px 24px 32px"
  }}>
    <div style={{ maxWidth: 1320, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 40, marginBottom: 48 }}>
        <div>
          <Logo size={26} color="var(--cream)" />
          <p style={{ marginTop: 16, color: "var(--line)", fontSize: 13, lineHeight: 1.6 }}>
            Pretoria's beauty network. Discover. Book. Glow up.
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            {[Instagram, Facebook, Globe].map((Icon, i) => (
              <button key={i} style={{
                width: 36, height: 36, borderRadius: "50%", background: "var(--ink-soft)",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}><Icon size={14} color="var(--cream)" /></button>
            ))}
          </div>
        </div>
        {[
          { t: "Discover", l: ["Explore pros", "Categories", "Suburbs", "Featured"] },
          { t: "For Pros", l: ["Become a pro", "Pricing", "Resources", "Pro stories"] },
          { t: "Company", l: ["About", "Careers", "Press", "Contact"] },
          { t: "Legal", l: ["Terms", "Privacy", "Refunds", "Code of conduct"] },
        ].map((col, i) => (
          <div key={i}>
            <h4 style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold)", marginBottom: 16 }}>{col.t}</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {col.l.map(item => (
                <a key={item} style={{ fontSize: 14, color: "var(--line)", cursor: "pointer", transition: "color 0.2s" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "var(--cream)"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "var(--line)"}
                >{item}</a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{
        paddingTop: 32, borderTop: "1px solid #2a2420",
        display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16,
        fontSize: 13, color: "var(--ink-mute)"
      }}>
        <span>© 2026 StyleConnect. Made in Pretoria with care.</span>
        <span>Proudly South African 🇿🇦</span>
      </div>
    </div>
  </footer>
);

// ============================================================================
// PRO DASHBOARD — the "backend" for technicians to manage their business
// ============================================================================
const ProDashboard = ({ user, tech, onUpdateTech, bookings, onUpdateBooking, onLogout, onNav }) => {
  const [section, setSection] = useState("overview");

  const myBookings = bookings.filter(b => b.tech.id === tech?.id);
  const upcoming = myBookings.filter(b => b.status === "confirmed" || b.status === "pending");
  const today = myBookings.filter(b => b.date === todayISO() && b.status !== "cancelled");
  const totalEarnings = myBookings.filter(b => b.status === "completed").reduce((s, b) => s + (b.service?.price || 0), 0);
  const monthEarnings = myBookings
    .filter(b => b.status === "completed" && new Date(b.date).getMonth() === new Date().getMonth())
    .reduce((s, b) => s + (b.service?.price || 0), 0);

  const navItems = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "bookings", label: "Bookings", icon: Calendar, badge: upcoming.length },
    { id: "calendar", label: "Calendar", icon: Clock3 },
    { id: "profile", label: "My Profile", icon: User },
    { id: "portfolio", label: "Portfolio", icon: ImageIcon },
    { id: "services", label: "Services", icon: Briefcase },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "insights", label: "Insights", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="dashboard-shell" style={{ display: "flex", minHeight: "100vh", background: "var(--cream)" }}>
      {/* SIDEBAR */}
      <aside className="desktop-only" style={{
        width: 260, background: "var(--ink)", color: "var(--cream)",
        padding: 24, display: "flex", flexDirection: "column", flexShrink: 0,
        position: "sticky", top: 0, height: "100vh"
      }}>
        <div onClick={() => onNav("home")} style={{ cursor: "pointer", marginBottom: 40 }}>
          <Logo size={26} color="var(--cream)" />
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setSection(item.id)}
              style={{
                padding: "11px 14px", borderRadius: 10, textAlign: "left",
                display: "flex", alignItems: "center", gap: 12,
                background: section === item.id ? "var(--ink-soft)" : "transparent",
                color: section === item.id ? "var(--cream)" : "var(--line)",
                fontSize: 14, fontWeight: 500,
                transition: "all 0.15s"
              }}
              onMouseEnter={(e) => { if (section !== item.id) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
              onMouseLeave={(e) => { if (section !== item.id) e.currentTarget.style.background = "transparent"; }}
            >
              <item.icon size={16} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge ? (
                <span style={{
                  padding: "2px 7px", borderRadius: 999, background: "var(--gold)",
                  color: "var(--ink)", fontSize: 11, fontWeight: 600
                }}>{item.badge}</span>
              ) : null}
            </button>
          ))}
        </nav>

        <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid #2a2420" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 4px"
          }}>
            <img src={tech?.avatar} alt="" style={{ width: 36, height: 36, borderRadius: "50%" }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
              <div style={{ fontSize: 11, color: "var(--ink-mute)" }}>Pro account</div>
            </div>
          </div>
          <button onClick={onLogout} style={{
            width: "100%", padding: "10px 14px", marginTop: 4, borderRadius: 10,
            display: "flex", alignItems: "center", gap: 12, color: "var(--line)",
            fontSize: 14, fontWeight: 500
          }}>
            <LogOut size={16} /> Log out
          </button>
        </div>
      </aside>

      {/* MOBILE TOP BAR */}
      <div className="mobile-only" style={{
        position: "sticky", top: 0, background: "var(--ink)", color: "var(--cream)",
        zIndex: 50, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10
      }}>
        <Logo size={22} color="var(--cream)" />
        <div style={{ display: "flex", gap: 8, alignItems: "center", flex: 1, justifyContent: "flex-end" }}>
          <select value={section} onChange={(e) => setSection(e.target.value)}
            className="sc-select-dark"
            style={{ padding: "8px 10px", background: "var(--ink-soft)", color: "var(--cream)", border: "1px solid #2a2420", borderRadius: 8, fontSize: 13, maxWidth: 180 }}>
            {navItems.map(item => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
          <button onClick={onLogout} title="Log out" style={{
            padding: 8, color: "var(--line)", background: "transparent",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <main style={{ flex: 1, padding: "32px clamp(20px, 4vw, 48px) 80px", minWidth: 0 }} className="mobile-pad-bottom">
        {section === "overview" && (
          <DashOverview tech={tech} bookings={myBookings} today={today} upcoming={upcoming} totalEarnings={totalEarnings} monthEarnings={monthEarnings} onSection={setSection} />
        )}
        {section === "bookings" && (
          <DashBookings bookings={myBookings} onUpdateBooking={onUpdateBooking} />
        )}
        {section === "calendar" && (
          <DashCalendar bookings={myBookings} />
        )}
        {section === "profile" && (
          <DashProfile tech={tech} onUpdateTech={onUpdateTech} />
        )}
        {section === "portfolio" && (
          <DashPortfolio tech={tech} onUpdateTech={onUpdateTech} />
        )}
        {section === "services" && (
          <DashServices tech={tech} onUpdateTech={onUpdateTech} />
        )}
        {section === "reviews" && (
          <DashReviews tech={tech} />
        )}
        {section === "insights" && (
          <DashInsights tech={tech} bookings={myBookings} totalEarnings={totalEarnings} monthEarnings={monthEarnings} />
        )}
        {section === "settings" && (
          <DashSettings user={user} />
        )}
      </main>
    </div>
  );
};

// ---- Overview ----
const DashOverview = ({ tech, bookings, today, upcoming, totalEarnings, monthEarnings, onSection }) => (
  <div>
    <div style={{ marginBottom: 32 }}>
      <h1 className="serif" style={{ fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 500, lineHeight: 1 }}>
        Welcome back, <span className="italic-serif">{tech?.name?.split(" ")[0]}</span>
      </h1>
      <p style={{ color: "var(--ink-mute)", marginTop: 8 }}>Here's what's happening with your business today.</p>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 32 }}>
      <StatCard label="Today's bookings" value={today.length} icon={Calendar} accent="gold" />
      <StatCard label="Upcoming" value={upcoming.length} icon={Clock3} accent="ink" />
      <StatCard label="This month" value={formatPrice(monthEarnings)} icon={TrendingUp} accent="sage" />
      <StatCard label="All-time earnings" value={formatPrice(totalEarnings)} icon={DollarSign} accent="plum" />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
      <Panel title="Today's schedule" actions={<Btn variant="ghost" size="sm" onClick={() => onSection("calendar")}>View calendar →</Btn>}>
        {today.length === 0 ? (
          <EmptyState icon={Calendar} text="No bookings today. Time to chill or update your portfolio." />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {today.map(b => <BookingRow key={b.id} booking={b} compact />)}
          </div>
        )}
      </Panel>

      <Panel title="Profile health" actions={<Btn variant="ghost" size="sm" onClick={() => onSection("profile")}>Edit profile →</Btn>}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { l: "Profile photo", ok: !!tech?.avatar },
            { l: "Bio", ok: tech?.bio?.length > 50 },
            { l: "Cover image", ok: !!tech?.cover },
            { l: "Portfolio (3+)", ok: tech?.portfolio?.length >= 3 },
            { l: "Services listed", ok: tech?.services?.length > 0 },
            { l: "Verified pro", ok: tech?.verified },
          ].map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 14 }}>
              <span style={{ color: c.ok ? "var(--ink-soft)" : "var(--ink-mute)" }}>{c.l}</span>
              {c.ok ? (
                <CheckCircle2 size={18} color="var(--sage)" />
              ) : (
                <span style={{ fontSize: 12, color: "var(--terracotta)" }}>Incomplete</span>
              )}
            </div>
          ))}
        </div>
      </Panel>
    </div>

    <Panel title="Recent bookings" style={{ marginTop: 24 }}
      actions={<Btn variant="ghost" size="sm" onClick={() => onSection("bookings")}>View all →</Btn>}>
      {bookings.slice(0, 5).length === 0 ? (
        <EmptyState icon={Calendar} text="No bookings yet. Share your StyleConnect profile to start booking clients." />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {bookings.slice(0, 5).map(b => <BookingRow key={b.id} booking={b} />)}
        </div>
      )}
    </Panel>
  </div>
);

const StatCard = ({ label, value, icon: Icon, accent = "ink" }) => {
  const colors = {
    ink: { bg: "var(--ink)", color: "var(--cream)", iconBg: "var(--gold)" },
    gold: { bg: "var(--white)", color: "var(--ink)", iconBg: "var(--gold)" },
    sage: { bg: "var(--white)", color: "var(--ink)", iconBg: "var(--sage)" },
    plum: { bg: "var(--white)", color: "var(--ink)", iconBg: "var(--plum)" },
  };
  const c = colors[accent];
  return (
    <div style={{
      padding: 22, borderRadius: 18, background: c.bg, color: c.color,
      border: accent === "ink" ? "none" : "1px solid var(--line-soft)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <span style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.7 }}>{label}</span>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: c.iconBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={16} color="var(--ink)" />
        </div>
      </div>
      <div className="serif" style={{ fontSize: 36, fontWeight: 500, lineHeight: 1, letterSpacing: "-0.03em" }}>{value}</div>
    </div>
  );
};

const Panel = ({ title, actions, children, style }) => (
  <section style={{
    background: "var(--white)", borderRadius: 18, padding: 24,
    border: "1px solid var(--line-soft)", ...style
  }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
      <h2 className="serif" style={{ fontSize: 22, fontWeight: 500 }}>{title}</h2>
      {actions}
    </div>
    {children}
  </section>
);

const EmptyState = ({ icon: Icon, text }) => (
  <div style={{ padding: "32px 16px", textAlign: "center" }}>
    <Icon size={28} color="var(--ink-mute)" style={{ margin: "0 auto", display: "block", opacity: 0.5 }} />
    <p style={{ color: "var(--ink-mute)", marginTop: 12, fontSize: 14 }}>{text}</p>
  </div>
);

const BookingRow = ({ booking, compact, onUpdate }) => {
  const statusColors = {
    pending: { bg: "#FEF6E5", color: "#A6783F" },
    confirmed: { bg: "#E8F0E1", color: "#3F5A2E" },
    completed: { bg: "var(--bone)", color: "var(--ink-mute)" },
    cancelled: { bg: "#FBEAE6", color: "var(--terracotta)" },
  };
  const c = statusColors[booking.status] || statusColors.pending;
  return (
    <div style={{
      display: "grid", gridTemplateColumns: compact ? "auto 1fr auto" : "auto 1fr auto auto",
      gap: 14, alignItems: "center", padding: "14px 16px",
      background: "var(--cream)", borderRadius: 12,
      border: "1px solid var(--line-soft)"
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 8, background: "var(--ink)", color: "var(--cream)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"
      }}>
        <span className="serif" style={{ fontSize: 16, fontWeight: 500, lineHeight: 1 }}>{booking.time?.slice(0, 2)}</span>
        <span style={{ fontSize: 9, color: "var(--gold)" }}>{booking.time?.slice(-2)}</span>
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {booking.customerName || "Guest"} · {booking.service?.name}
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-mute)", marginTop: 2 }}>
          {formatDay(booking.date)} · {formatPrice(booking.service?.price || 0)}
        </div>
      </div>
      {!compact && (
        <span style={{
          padding: "4px 10px", borderRadius: 999, fontSize: 11,
          fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em",
          background: c.bg, color: c.color
        }}>{booking.status}</span>
      )}
      {onUpdate && (
        <div style={{ display: "flex", gap: 6 }}>
          {booking.status === "pending" && (
            <>
              <Btn size="sm" variant="primary" icon={Check} onClick={() => onUpdate(booking.id, "confirmed")}>Accept</Btn>
              <Btn size="sm" variant="danger" onClick={() => onUpdate(booking.id, "cancelled")}>Decline</Btn>
            </>
          )}
          {booking.status === "confirmed" && (
            <Btn size="sm" variant="cream" onClick={() => onUpdate(booking.id, "completed")}>Mark complete</Btn>
          )}
        </div>
      )}
    </div>
  );
};

// ---- Bookings ----
const DashBookings = ({ bookings, onUpdateBooking }) => {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? bookings : bookings.filter(b => b.status === filter);

  return (
    <div>
      <h1 className="serif" style={{ fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 500, marginBottom: 8 }}>Bookings</h1>
      <p style={{ color: "var(--ink-mute)", marginBottom: 28 }}>Manage all your appointments here.</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {[
          ["all", "All", bookings.length],
          ["pending", "Pending", bookings.filter(b => b.status === "pending").length],
          ["confirmed", "Confirmed", bookings.filter(b => b.status === "confirmed").length],
          ["completed", "Completed", bookings.filter(b => b.status === "completed").length],
          ["cancelled", "Cancelled", bookings.filter(b => b.status === "cancelled").length],
        ].map(([k, label, n]) => (
          <button key={k} onClick={() => setFilter(k)}
            style={{
              padding: "9px 16px", borderRadius: 999, fontSize: 13, fontWeight: 500,
              background: filter === k ? "var(--ink)" : "var(--white)",
              color: filter === k ? "var(--cream)" : "var(--ink-soft)",
              border: filter === k ? "1px solid var(--ink)" : "1px solid var(--line)",
              transition: "all 0.2s"
            }}>
            {label} <span style={{ opacity: 0.6, marginLeft: 4 }}>({n})</span>
          </button>
        ))}
      </div>

      <Panel title={`${filtered.length} booking${filtered.length !== 1 ? "s" : ""}`}>
        {filtered.length === 0 ? (
          <EmptyState icon={Calendar} text="No bookings in this category." />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filtered.map(b => <BookingRow key={b.id} booking={b} onUpdate={onUpdateBooking} />)}
          </div>
        )}
      </Panel>
    </div>
  );
};

// ---- Calendar ----
const DashCalendar = ({ bookings }) => {
  const [weekOffset, setWeekOffset] = useState(0);
  const startOfWeek = new Date(); startOfWeek.setDate(startOfWeek.getDate() + weekOffset * 7 - startOfWeek.getDay());
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(d.getDate() + i);
    return d;
  });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 className="serif" style={{ fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 500 }}>Calendar</h1>
          <p style={{ color: "var(--ink-mute)", marginTop: 6 }}>Your schedule at a glance.</p>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Btn variant="outline" size="sm" icon={ChevronLeft} onClick={() => setWeekOffset(w => w - 1)}>Prev</Btn>
          <Btn variant="ghost" size="sm" onClick={() => setWeekOffset(0)}>This week</Btn>
          <Btn variant="outline" size="sm" iconRight={ChevronRight} onClick={() => setWeekOffset(w => w + 1)}>Next</Btn>
        </div>
      </div>

      <div style={{
        background: "var(--white)", borderRadius: 18, padding: 20,
        border: "1px solid var(--line-soft)", overflow: "auto"
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "60px repeat(7, minmax(120px, 1fr))", gap: 0, minWidth: 700 }}>
          <div></div>
          {days.map((d, i) => {
            const isToday = d.toDateString() === new Date().toDateString();
            return (
              <div key={i} style={{
                textAlign: "center", padding: "10px 8px",
                borderBottom: "1px solid var(--line-soft)",
                background: isToday ? "var(--bone)" : "transparent",
                borderRadius: isToday ? "8px 8px 0 0" : 0,
              }}>
                <div style={{ fontSize: 11, color: "var(--ink-mute)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {d.toLocaleDateString("en-ZA", { weekday: "short" })}
                </div>
                <div className="serif" style={{ fontSize: 22, fontWeight: 500, color: isToday ? "var(--gold-deep)" : "var(--ink)" }}>{d.getDate()}</div>
              </div>
            );
          })}

          {[9, 10, 11, 12, 13, 14, 15, 16, 17].map(hour => (
            <React.Fragment key={hour}>
              <div style={{
                fontSize: 11, color: "var(--ink-mute)", padding: "12px 8px 4px 0", textAlign: "right",
                borderRight: "1px solid var(--line-soft)"
              }}>{hour}:00</div>
              {days.map((d, i) => {
                const dStr = d.toISOString().split("T")[0];
                const slot = bookings.find(b => b.date === dStr && parseInt(b.time?.split(":")[0]) === hour && b.status !== "cancelled");
                return (
                  <div key={i} style={{
                    minHeight: 56, padding: 4,
                    borderBottom: "1px solid var(--line-soft)",
                    borderLeft: "1px solid var(--line-soft)"
                  }}>
                    {slot && (
                      <div style={{
                        background: slot.status === "confirmed" ? "var(--gold)" : "var(--cream-dark)",
                        color: "var(--ink)", padding: "6px 8px", borderRadius: 8,
                        fontSize: 11, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center"
                      }}>
                        <div style={{ fontWeight: 600, lineHeight: 1.2 }}>{slot.customerName || "Booking"}</div>
                        <div style={{ opacity: 0.7, lineHeight: 1.2 }}>{slot.service?.name}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

// ---- Profile editor ----
const DashProfile = ({ tech, onUpdateTech }) => {
  const [form, setForm] = useState({
    name: tech?.name || "",
    bio: tech?.bio || "",
    category: tech?.category || "",
    suburb: tech?.suburb || "",
    phone: tech?.phone || "",
    instagram: tech?.instagram || "",
    hours: tech?.hours || "",
    yearsExperience: tech?.yearsExperience || 0,
  });

  const save = () => onUpdateTech({ ...tech, ...form });

  return (
    <div>
      <h1 className="serif" style={{ fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 500, marginBottom: 8 }}>My Profile</h1>
      <p style={{ color: "var(--ink-mute)", marginBottom: 28 }}>This is what customers see when they visit your page.</p>

      <Panel title="Profile basics">
        <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 24, flexWrap: "wrap" }}>
          <img src={tech?.avatar} alt="" style={{ width: 88, height: 88, borderRadius: "50%" }} />
          <div>
            <Btn variant="outline" size="sm" icon={Camera}>Change photo</Btn>
            <p style={{ fontSize: 12, color: "var(--ink-mute)", marginTop: 8 }}>JPG, PNG. Max 5MB.</p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          <Input label="Display name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: "var(--ink-mute)", letterSpacing: "0.04em", textTransform: "uppercase" }}>Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={selectStyle}>
              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: "var(--ink-mute)", letterSpacing: "0.04em", textTransform: "uppercase" }}>Suburb</label>
            <select value={form.suburb} onChange={(e) => setForm({ ...form, suburb: e.target.value })} style={selectStyle}>
              {SUBURBS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <Input label="Years of experience" type="number" value={form.yearsExperience} onChange={(e) => setForm({ ...form, yearsExperience: Number(e.target.value) })} />
          <Input label="Phone" icon={Phone} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Input label="Instagram (optional)" icon={Instagram} value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} />
          <Input label="Working hours" icon={Clock} value={form.hours} onChange={(e) => setForm({ ...form, hours: e.target.value })} style={{ gridColumn: "span 2" }} />
        </div>

        <div style={{ marginTop: 16 }}>
          <Textarea label="About you" placeholder="Tell clients about your craft, experience, and what makes you different." value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={4} />
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
          <Btn variant="primary" icon={Check} onClick={save}>Save changes</Btn>
        </div>
      </Panel>
    </div>
  );
};

// ---- Portfolio editor ----
const DashPortfolio = ({ tech, onUpdateTech }) => {
  const remove = (idx) => onUpdateTech({ ...tech, portfolio: tech.portfolio.filter((_, i) => i !== idx) });
  const add = () => {
    const samples = [
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g75%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g75%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22110%22%20fill%3D%22%238B5E3C%22%2F%3E%3Crect%20x%3D%22-110%22%20y%3D%22-130%22%20width%3D%22220%22%20height%3D%2250%22%20fill%3D%22%231A1614%22%2F%3E%3Cline%20x1%3D%22-110%22%20y1%3D%22-80%22%20x2%3D%22110%22%20y2%3D%22-80%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22100%22%20r%3D%22130%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Eline%20up%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g76%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g76%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22105%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M-105%2C-50%20Q-100%2C-160%200%2C-160%20Q100%2C-160%20105%2C-50%20L105%2C-100%20Q105%2C-105%200%2C-105%20Q-105%2C-105%20-105%2C-100%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%2290%22%20r%3D%22125%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Eskin%20fade%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g77%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g77%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22100%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M-100%2C-50%20Q-100%2C-130%200%2C-150%20Q100%2C-130%20100%2C-50%20L100%2C-90%20Q60%2C-100%200%2C-100%20Q-60%2C-100%20-100%2C-90%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%2280%22%20r%3D%22120%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Etaper%3C%2Ftext%3E%20%3C%2Fsvg%3E",
      "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22g78%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23g78%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28300%2C300%29%22%3E%3Ccircle%20cx%3D%220%22%20cy%3D%22-50%22%20r%3D%22100%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M-100%2C-50%20Q-100%2C-130%200%2C-150%20Q100%2C-130%20100%2C-50%20L100%2C-90%20Q60%2C-100%200%2C-100%20Q-60%2C-100%20-100%2C-90%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%220%22%20cy%3D%2280%22%20r%3D%22120%22%20fill%3D%22%231A1614%22%2F%3E%3C%2Fg%3E%20%3Ctext%20x%3D%2240%22%20y%3D%22570%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%3Etaper%3C%2Ftext%3E%20%3C%2Fsvg%3E",
    ];
    onUpdateTech({ ...tech, portfolio: [...tech.portfolio, samples[Math.floor(Math.random() * samples.length)]] });
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 className="serif" style={{ fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 500 }}>Portfolio</h1>
          <p style={{ color: "var(--ink-mute)", marginTop: 6 }}>{tech?.portfolio?.length || 0} images. Show your best work first.</p>
        </div>
        <Btn variant="primary" icon={Upload} onClick={add}>Upload image</Btn>
      </div>

      <Panel title="Your work">
        {tech?.portfolio?.length === 0 ? (
          <EmptyState icon={ImageIcon} text="No images yet. Upload your first piece." />
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
            {tech.portfolio.map((src, i) => (
              <div key={i} style={{ position: "relative", aspectRatio: "1/1", borderRadius: 12, overflow: "hidden" }}>
                <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <button onClick={() => remove(i)} style={{
                  position: "absolute", top: 8, right: 8, width: 32, height: 32,
                  borderRadius: "50%", background: "rgba(26,22,20,0.85)", color: "var(--cream)",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  <Trash2 size={14} />
                </button>
                {i === 0 && (
                  <div style={{ position: "absolute", bottom: 8, left: 8 }}>
                    <Badge color="gold">Cover</Badge>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
};

// ---- Services editor ----
const DashServices = ({ tech, onUpdateTech }) => {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", price: "", duration: "" });

  const startEdit = (idx) => {
    const s = tech.services[idx];
    setEditing(idx);
    setForm({ name: s.name, price: s.price, duration: s.duration });
  };
  const startNew = () => { setEditing("new"); setForm({ name: "", price: "", duration: "" }); };
  const save = () => {
    const newService = { name: form.name, price: Number(form.price), duration: Number(form.duration) };
    let services;
    if (editing === "new") services = [...tech.services, newService];
    else services = tech.services.map((s, i) => i === editing ? newService : s);
    onUpdateTech({ ...tech, services });
    setEditing(null);
  };
  const remove = (idx) => onUpdateTech({ ...tech, services: tech.services.filter((_, i) => i !== idx) });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 className="serif" style={{ fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 500 }}>Services</h1>
          <p style={{ color: "var(--ink-mute)", marginTop: 6 }}>Set what you offer and how much it costs.</p>
        </div>
        <Btn variant="primary" icon={Plus} onClick={startNew}>Add service</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        {tech?.services?.map((s, i) => (
          <div key={i} style={{
            background: "var(--white)", borderRadius: 14, padding: 22,
            border: "1px solid var(--line-soft)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <h3 className="serif" style={{ fontSize: 20, fontWeight: 500, marginBottom: 4 }}>{s.name}</h3>
                <div style={{ fontSize: 13, color: "var(--ink-mute)" }}>{formatDuration(s.duration)}</div>
              </div>
              <span className="serif" style={{ fontSize: 24, fontWeight: 500 }}>{formatPrice(s.price)}</span>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
              <Btn variant="outline" size="sm" icon={Edit3} onClick={() => startEdit(i)}>Edit</Btn>
              <Btn variant="ghost" size="sm" icon={Trash2} onClick={() => remove(i)}>Remove</Btn>
            </div>
          </div>
        ))}
      </div>

      <Modal open={editing !== null} onClose={() => setEditing(null)}>
        <h2 className="serif" style={{ fontSize: 28, fontWeight: 500, marginBottom: 20 }}>
          {editing === "new" ? "New service" : "Edit service"}
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Input label="Service name" placeholder="e.g. Skin Fade" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Input label="Price (R)" type="number" placeholder="180" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <Input label="Duration (min)" type="number" placeholder="45" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 24 }}>
          <Btn variant="ghost" onClick={() => setEditing(null)}>Cancel</Btn>
          <Btn variant="primary" disabled={!form.name || !form.price || !form.duration} onClick={save}>Save</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ---- Reviews ----
const DashReviews = ({ tech }) => (
  <div>
    <h1 className="serif" style={{ fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 500, marginBottom: 8 }}>Reviews</h1>
    <p style={{ color: "var(--ink-mute)", marginBottom: 28 }}>What your clients are saying.</p>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
      <StatCard label="Average rating" value={tech?.rating} icon={Star} accent="gold" />
      <StatCard label="Total reviews" value={tech?.reviewCount} icon={MessageSquare} accent="ink" />
      <StatCard label="5-star reviews" value={tech?.reviews?.filter(r => r.rating === 5).length || 0} icon={Award} accent="sage" />
    </div>

    <Panel title="All reviews">
      {tech?.reviews?.length === 0 ? (
        <EmptyState icon={MessageSquare} text="No reviews yet. Complete bookings to start collecting feedback." />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {tech.reviews.map(r => (
            <div key={r.id} style={{
              padding: 18, background: "var(--cream)", borderRadius: 12,
              border: "1px solid var(--line-soft)"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%", background: "var(--bone)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600
                  }}>{r.customer.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 14 }}>{r.customer}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-mute)" }}>{formatDate(r.date)}</div>
                  </div>
                </div>
                <Stars value={r.rating} />
              </div>
              <p style={{ color: "var(--ink-soft)", lineHeight: 1.6, fontSize: 14 }}>{r.text}</p>
              <div style={{ marginTop: 10 }}>
                <Btn variant="ghost" size="sm" icon={Send}>Reply</Btn>
              </div>
            </div>
          ))}
        </div>
      )}
    </Panel>
  </div>
);

// ---- Insights ----
const DashInsights = ({ tech, bookings, totalEarnings, monthEarnings }) => {
  const completedBookings = bookings.filter(b => b.status === "completed");

  // Service revenue breakdown
  const serviceStats = {};
  completedBookings.forEach(b => {
    const name = b.service?.name || "Other";
    if (!serviceStats[name]) serviceStats[name] = { count: 0, revenue: 0 };
    serviceStats[name].count++;
    serviceStats[name].revenue += b.service?.price || 0;
  });
  const topServices = Object.entries(serviceStats).sort((a, b) => b[1].revenue - a[1].revenue);
  const maxRev = Math.max(...topServices.map(([, s]) => s.revenue), 1);

  // Last 7 days bookings
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    const ds = d.toISOString().split("T")[0];
    return {
      day: d.toLocaleDateString("en-ZA", { weekday: "short" }),
      count: bookings.filter(b => b.date === ds).length
    };
  });
  const maxCount = Math.max(...last7.map(d => d.count), 1);

  return (
    <div>
      <h1 className="serif" style={{ fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 500, marginBottom: 8 }}>Insights</h1>
      <p style={{ color: "var(--ink-mute)", marginBottom: 28 }}>Understand what's working.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
        <StatCard label="This month" value={formatPrice(monthEarnings)} icon={TrendingUp} accent="ink" />
        <StatCard label="All time" value={formatPrice(totalEarnings)} icon={DollarSign} accent="gold" />
        <StatCard label="Completed jobs" value={completedBookings.length} icon={CheckCircle2} accent="sage" />
        <StatCard label="Profile views" value="1,247" icon={Eye} accent="plum" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
        <Panel title="Last 7 days">
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 200, padding: "20px 0" }}>
            {last7.map((d, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: "100%", height: `${(d.count / maxCount) * 100}%`, minHeight: 4,
                  background: "linear-gradient(180deg, var(--gold) 0%, var(--gold-deep) 100%)",
                  borderRadius: "8px 8px 0 0", display: "flex", alignItems: "flex-start",
                  justifyContent: "center", paddingTop: 6,
                  fontSize: 12, fontWeight: 600, color: "var(--ink)"
                }}>
                  {d.count > 0 ? d.count : ""}
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-mute)" }}>{d.day}</div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Top services">
          {topServices.length === 0 ? (
            <EmptyState icon={Briefcase} text="Complete some bookings to see top services." />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {topServices.slice(0, 5).map(([name, s], i) => (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 13 }}>
                    <span style={{ fontWeight: 500 }}>{name}</span>
                    <span style={{ color: "var(--ink-mute)" }}>{formatPrice(s.revenue)} · {s.count} jobs</span>
                  </div>
                  <div style={{ height: 8, background: "var(--bone)", borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ width: `${(s.revenue / maxRev) * 100}%`, height: "100%", background: "var(--gold)" }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
};

// ---- Settings ----
const DashSettings = ({ user }) => {
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSMS, setNotifSMS] = useState(true);
  const [notifMarketing, setNotifMarketing] = useState(false);

  return (
    <div>
      <h1 className="serif" style={{ fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 500, marginBottom: 8 }}>Settings</h1>
      <p style={{ color: "var(--ink-mute)", marginBottom: 28 }}>Account preferences and notifications.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16, maxWidth: 720 }}>
        <Panel title="Account">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Input label="Email" defaultValue={user.email} icon={Mail} />
            <Input label="Phone" defaultValue={user.phone} icon={Phone} />
            <div style={{ paddingTop: 16, borderTop: "1px solid var(--line-soft)" }}>
              <Btn variant="outline" size="sm">Change password</Btn>
            </div>
          </div>
        </Panel>

        <Panel title="Notifications">
          {[
            { l: "Email notifications", d: "New bookings, cancellations, reviews", v: notifEmail, set: setNotifEmail },
            { l: "SMS notifications", d: "Same-day booking reminders", v: notifSMS, set: setNotifSMS },
            { l: "Marketing emails", d: "Tips, news, and feature updates", v: notifMarketing, set: setNotifMarketing },
          ].map((row, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "14px 0",
              borderBottom: i < 2 ? "1px solid var(--line-soft)" : "none"
            }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{row.l}</div>
                <div style={{ fontSize: 13, color: "var(--ink-mute)", marginTop: 2 }}>{row.d}</div>
              </div>
              <Toggle value={row.v} onChange={row.set} />
            </div>
          ))}
        </Panel>

        <Panel title="Subscription">
          <div style={{
            padding: 18, background: "linear-gradient(135deg, var(--ink) 0%, var(--ink-soft) 100%)",
            color: "var(--cream)", borderRadius: 14,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <Badge color="gold" icon={Crown}>Pro Plan</Badge>
                <div className="serif" style={{ fontSize: 24, fontWeight: 500, marginTop: 8 }}>R249/month</div>
                <div style={{ fontSize: 13, color: "var(--line)", marginTop: 4 }}>Renews on 27 May 2026</div>
              </div>
              <Btn variant="gold" size="sm">Manage plan</Btn>
            </div>
          </div>
        </Panel>

        <Panel title="Danger zone">
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Btn variant="danger" size="sm">Pause my profile</Btn>
            <Btn variant="danger" size="sm">Delete account</Btn>
          </div>
        </Panel>
      </div>
    </div>
  );
};

const Toggle = ({ value, onChange }) => (
  <button onClick={() => onChange(!value)} style={{
    width: 44, height: 24, borderRadius: 999,
    background: value ? "var(--ink)" : "var(--line)",
    position: "relative", transition: "background 0.2s", padding: 2,
  }}>
    <div style={{
      width: 20, height: 20, borderRadius: "50%", background: "var(--cream)",
      position: "absolute", top: 2, left: value ? 22 : 2,
      transition: "left 0.2s", boxShadow: "var(--shadow-sm)"
    }} />
  </button>
);

// ============================================================================
// CUSTOMER ACCOUNT PAGE
// ============================================================================
const CustomerAccount = ({ user, bookings, onLogout, onNav, onCancelBooking }) => {
  const [tab, setTab] = useState("bookings");
  const upcoming = bookings.filter(b => b.status === "confirmed" || b.status === "pending");
  const past = bookings.filter(b => b.status === "completed" || b.status === "cancelled");

  return (
    <div style={{ background: "var(--cream)", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px 80px" }}>
        <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 36, flexWrap: "wrap" }}>
          <div style={{
            width: 80, height: 80, borderRadius: "50%", background: "var(--ink)", color: "var(--cream)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 30, fontWeight: 600, fontFamily: "'Fraunces', serif",
          }}>{user.name.charAt(0).toUpperCase()}</div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <h1 className="serif" style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 500 }}>
              Hi, <span className="italic-serif">{user.name.split(" ")[0]}</span>
            </h1>
            <p style={{ color: "var(--ink-mute)", marginTop: 6 }}>{user.email}</p>
          </div>
          <Btn variant="outline" icon={LogOut} onClick={onLogout}>Log out</Btn>
        </div>

        <div style={{ display: "flex", gap: 24, borderBottom: "1px solid var(--line-soft)", marginBottom: 28, overflowX: "auto" }}>
          {[["bookings", "My Bookings"], ["saved", "Saved Pros"], ["settings", "Settings"]].map(([k, label]) => (
            <button key={k} onClick={() => setTab(k)}
              style={{
                padding: "14px 0", fontSize: 15, fontWeight: 500,
                color: tab === k ? "var(--ink)" : "var(--ink-mute)",
                borderBottom: tab === k ? "2px solid var(--ink)" : "2px solid transparent",
                whiteSpace: "nowrap"
              }}>
              {label}
            </button>
          ))}
        </div>

        {tab === "bookings" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <Panel title={`Upcoming (${upcoming.length})`}>
              {upcoming.length === 0 ? (
                <EmptyState icon={Calendar} text="No upcoming bookings. Find your next pro now." />
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {upcoming.map(b => <CustomerBookingCard key={b.id} booking={b} onCancel={() => onCancelBooking(b.id)} onNav={onNav} />)}
                </div>
              )}
            </Panel>
            <Panel title={`Past (${past.length})`}>
              {past.length === 0 ? (
                <EmptyState icon={Clock} text="No past bookings yet." />
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {past.map(b => <CustomerBookingCard key={b.id} booking={b} onNav={onNav} />)}
                </div>
              )}
            </Panel>
          </div>
        )}

        {tab === "saved" && (
          <Panel title="Saved technicians">
            <EmptyState icon={Heart} text="You haven't saved any pros yet. Tap the heart on a profile to save." />
          </Panel>
        )}

        {tab === "settings" && (
          <Panel title="Account">
            <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 480 }}>
              <Input label="Name" defaultValue={user.name} icon={User} />
              <Input label="Email" defaultValue={user.email} icon={Mail} />
              <Input label="Phone" defaultValue={user.phone} icon={Phone} />
            </div>
          </Panel>
        )}
      </div>
    </div>
  );
};

const CustomerBookingCard = ({ booking, onCancel, onNav }) => {
  const statusColors = {
    pending: { bg: "#FEF6E5", color: "#A6783F", label: "Pending" },
    confirmed: { bg: "#E8F0E1", color: "#3F5A2E", label: "Confirmed" },
    completed: { bg: "var(--bone)", color: "var(--ink-mute)", label: "Completed" },
    cancelled: { bg: "#FBEAE6", color: "var(--terracotta)", label: "Cancelled" },
  };
  const c = statusColors[booking.status];
  return (
    <div style={{
      padding: 18, background: "var(--cream)", borderRadius: 14,
      border: "1px solid var(--line-soft)",
      display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 16, alignItems: "center"
    }}>
      <img src={booking.tech.avatar} alt="" style={{ width: 56, height: 56, borderRadius: "50%" }} />
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>{booking.tech.name}</div>
        <div style={{ fontSize: 13, color: "var(--ink-mute)" }}>
          {booking.service?.name} · {formatDay(booking.date)} at {booking.time}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 8, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{
            padding: "3px 9px", borderRadius: 999, fontSize: 11,
            fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em",
            background: c.bg, color: c.color
          }}>{c.label}</span>
          <span style={{ fontSize: 13, color: "var(--ink)", fontWeight: 600 }}>{formatPrice(booking.service?.price || 0)}</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <Btn variant="ghost" size="sm" onClick={() => onNav("tech-profile", { id: booking.tech.id })}>View</Btn>
        {(booking.status === "pending" || booking.status === "confirmed") && onCancel && (
          <Btn variant="danger" size="sm" onClick={onCancel}>Cancel</Btn>
        )}
      </div>
    </div>
  );
};

// =============================================================
// MAIN APP — top-level state, routing, modals
// =============================================================

const App = () => {
  const [route, setRoute] = useState("home");
  const [routeParams, setRouteParams] = useState({});
  const [user, setUser] = useState(null);
  const [technicians, setTechnicians] = useState(SEED_TECHS);
  const [bookings, setBookings] = useState(() => generateSeedBookings(SEED_TECHS[0]));
  const [authModal, setAuthModal] = useState(null); // null | "login" | "register"
  const [bookingFor, setBookingFor] = useState(null);
  const [bookingService, setBookingService] = useState(null);
  const [toast, setToast] = useState(null);

  // Find tech record for logged-in pro
  const myTech = useMemo(() => {
    if (!user || user.role !== "tech") return null;
    return technicians.find((t) => t.id === user.techId) || technicians[0];
  }, [user, technicians]);

  // ---------- Handlers ----------
  const nav = (newRoute, params = {}) => {
    setRoute(newRoute);
    setRouteParams(params);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const search = ({ q, cat, suburb }) => {
    nav("explore", { q: q || "", cat: cat || "all", suburb: suburb || "all" });
  };

  const signIn = (mode = "login") => setAuthModal(mode);

  const auth = (userObj) => {
    const isRegister = userObj._mode === "register";
    let finalUser = userObj;
    // If registering as tech, create a new tech record
    if (userObj.role === "tech" && isRegister) {
      const newTech = {
        id: `t${Date.now()}`,
        name: userObj.name,
        category: "barber",
        suburb: "Hatfield",
        bio: "Welcome to my StyleConnect profile. Update your bio in your dashboard to introduce yourself to clients.",
        avatar: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20200%20200%22%3E%3Crect%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22%232A1F1A%22%2F%3E%3Cellipse%20cx%3D%22100%22%20cy%3D%2290%22%20rx%3D%2240%22%20ry%3D%2248%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M62%2C75%20Q60%2C55%20100%2C48%20Q140%2C55%20138%2C75%20Q138%2C72%20100%2C68%20Q62%2C72%2062%2C75%20Z%22%20fill%3D%22%231A1614%22%2F%3E%3Cellipse%20cx%3D%2284%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Cellipse%20cx%3D%22116%22%20cy%3D%2292%22%20rx%3D%224%22%20ry%3D%222.5%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%2284%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Ccircle%20cx%3D%22116%22%20cy%3D%2292%22%20r%3D%221.8%22%20fill%3D%22%231A1614%22%2F%3E%3Cpath%20d%3D%22M93%2C118%20Q100%2C116%20107%2C118%22%20stroke%3D%22%237A3540%22%20stroke-width%3D%221.5%22%20fill%3D%22none%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22125%22%20width%3D%2224%22%20height%3D%2220%22%20fill%3D%22%238B5E3C%22%2F%3E%3Cpath%20d%3D%22M30%2C200%20Q30%2C150%2070%2C140%20L130%2C140%20Q170%2C150%20170%2C200%20Z%22%20fill%3D%22%23C8975B%22%20opacity%3D%220.4%22%2F%3E%3C%2Fsvg%3E",
        cover: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%20%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%232A1F1A%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231A1614%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url%28%23bg%29%22%2F%3E%20%3Cg%20transform%3D%22translate%28840.0%2C90.0%29%20rotate%2815%29%22%3E%20%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%2260%22%20height%3D%22350%22%20fill%3D%22%23F2EBE0%22%20rx%3D%2230%22%2F%3E%20%3Cpath%20d%3D%22M0%2C40%20L60%2C80%20M0%2C90%20L60%2C130%20M0%2C140%20L60%2C180%20M0%2C190%20L60%2C230%20M0%2C240%20L60%2C280%20M0%2C290%20L60%2C330%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%2214%22%20opacity%3D%220.9%22%2F%3E%20%3C%2Fg%3E%20%3Cg%20transform%3D%22translate%28144.0%2C300.0%29%20scale%282.2%29%22%20opacity%3D%220.85%22%3E%20%3Ccircle%20cx%3D%2220%22%20cy%3D%2260%22%20r%3D%2214%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%20%3Ccircle%20cx%3D%2250%22%20cy%3D%2260%22%20r%3D%2214%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%20%3Cline%20x1%3D%2228%22%20y1%3D%2250%22%20x2%3D%22120%22%20y2%3D%220%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%20%3Cline%20x1%3D%2242%22%20y1%3D%2250%22%20x2%3D%22120%22%20y2%3D%220%22%20stroke%3D%22%23C8975B%22%20stroke-width%3D%223%22%2F%3E%20%3C%2Fg%3E%20%3Ctext%20x%3D%2296.0%22%20y%3D%22552.0%22%20font-family%3D%22serif%22%20font-size%3D%2222%22%20fill%3D%22%23C8975B%22%20font-style%3D%22italic%22%20opacity%3D%220.7%22%3E%E2%80%94%20precision%20%C2%B7%20craft%20%C2%B7%20style%3C%2Ftext%3E%20%3C%2Fsvg%3E",
        portfolio: [],
        services: [],
        hours: "Mon–Sat 9:00–18:00",
        phone: userObj.phone || "",
        instagram: "",
        yearsExperience: 1,
        verified: false,
        featured: false,
        rating: 0,
        reviewCount: 0,
        reviews: [],
      };
      setTechnicians((prev) => [newTech, ...prev]);
      finalUser = { ...userObj, techId: newTech.id };
    } else if (userObj.role === "tech") {
      // Login as tech — assume t1 for demo continuity
      finalUser = { ...userObj, techId: "t1" };
    }

    setUser(finalUser);
    setAuthModal(null);
    setToast({
      message: isRegister ? `Welcome, ${finalUser.name.split(" ")[0]}!` : "Welcome back!",
      type: "success",
    });
    if (finalUser.role === "tech") {
      nav("dashboard");
    } else {
      nav("home");
    }
  };

  const logout = () => {
    setUser(null);
    nav("home");
    setToast({ message: "Signed out", type: "info" });
  };

  const book = (tech, service = null) => {
    if (!user) {
      setAuthModal("login");
      setToast({ message: "Please sign in to book", type: "info" });
      return;
    }
    setBookingFor(tech);
    setBookingService(service);
  };

  const confirmBooking = ({ tech, service, date, time, notes }) => {
    const newBooking = {
      id: `b${Date.now()}`,
      tech,
      service,
      date,
      time,
      notes,
      customerName: user?.name || "Guest",
      customerId: user?.id || "guest",
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    setBookingFor(null);
    setBookingService(null);
    setToast({ message: "Booking sent! You'll get a confirmation soon.", type: "success" });
  };

  const cancelBooking = (id) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "cancelled" } : b)));
    setToast({ message: "Booking cancelled", type: "info" });
  };

  const updateBooking = (id, status) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    const labels = { confirmed: "Booking confirmed", cancelled: "Booking declined", completed: "Marked as completed" };
    setToast({ message: labels[status] || "Booking updated", type: "success" });
  };

  const updateTech = (updatedTech) => {
    setTechnicians((prev) => prev.map((t) => (t.id === updatedTech.id ? updatedTech : t)));
    setToast({ message: "Profile saved", type: "success" });
  };

  const addReview = (techId, { rating, text }) => {
    setTechnicians((prev) =>
      prev.map((t) => {
        if (t.id !== techId) return t;
        const newReview = {
          id: `r${Date.now()}`,
          author: user?.name || "Anonymous",
          rating,
          text,
          date: todayISO(),
        };
        const newReviews = [newReview, ...t.reviews];
        const avg = newReviews.reduce((s, r) => s + r.rating, 0) / newReviews.length;
        return { ...t, reviews: newReviews, reviewCount: newReviews.length, rating: Math.round(avg * 10) / 10 };
      })
    );
    setToast({ message: "Review posted. Thank you!", type: "success" });
  };

  // ---------- Route guards ----------
  const showHeader = route !== "dashboard";
  const showFooter = route !== "dashboard" && route !== "account";

  // Redirect if route requires auth
  useEffect(() => {
    if (route === "dashboard" && (!user || user.role !== "tech")) {
      nav("home");
    }
    if (route === "account" && !user) {
      nav("home");
    }
  }, [route, user]);

  // ---------- Render ----------
  const currentTech = route === "tech-profile" ? technicians.find((t) => t.id === routeParams.id) : null;

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", color: "var(--ink)" }}>
      {showHeader && (
        <Header
          user={user}
          currentRoute={route}
          onNav={nav}
          onSignIn={signIn}
          onLogout={logout}
          onAccount={() => nav(user?.role === "tech" ? "dashboard" : "account")}
        />
      )}

      {route === "home" && (
        <LandingPage onNav={nav} onSearch={search} technicians={technicians} onSignIn={signIn} />
      )}

      {route === "explore" && (
        <ExplorePage technicians={technicians} onNav={nav} initialFilters={routeParams} />
      )}

      {route === "tech-profile" && currentTech && (
        <TechProfilePage
          tech={currentTech}
          onNav={nav}
          onBook={book}
          currentUser={user}
          onAddReview={addReview}
          onSignIn={signIn}
        />
      )}

      {route === "tech-profile" && !currentTech && (
        <div style={{ padding: "120px 24px", textAlign: "center" }}>
          <h2 className="serif" style={{ fontSize: 32, marginBottom: 12 }}>Profile not found</h2>
          <Btn variant="primary" onClick={() => nav("explore")}>Back to explore</Btn>
        </div>
      )}

      {route === "how-it-works" && <HowItWorksPage onNav={nav} />}

      {route === "for-pros" && <ForProsPage onNav={nav} onSignIn={signIn} />}

      {route === "dashboard" && user?.role === "tech" && myTech && (
        <ProDashboard
          user={user}
          tech={myTech}
          bookings={bookings.filter((b) => b.tech.id === myTech.id)}
          onUpdateBooking={updateBooking}
          onUpdateTech={updateTech}
          onLogout={logout}
          onNav={nav}
        />
      )}

      {route === "account" && user && (
        <CustomerAccount
          user={user}
          bookings={bookings.filter((b) => b.customerId === user.id)}
          onLogout={logout}
          onNav={nav}
          onCancelBooking={cancelBooking}
        />
      )}

      {showFooter && <Footer onNav={nav} />}

      <AuthModal
        open={!!authModal}
        mode={authModal || "login"}
        onClose={() => setAuthModal(null)}
        onAuth={auth}
        onSwitchMode={(m) => setAuthModal(m)}
      />

      {bookingFor && (
        <BookingFlow
          tech={bookingFor}
          prefillService={bookingService}
          onClose={() => {
            setBookingFor(null);
            setBookingService(null);
          }}
          onConfirm={confirmBooking}
        />
      )}

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
};

export default App;