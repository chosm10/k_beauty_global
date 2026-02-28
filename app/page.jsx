"use client";  
import { useState } from "react";

const phases = [
  {
    id: 1,
    name: "Phase 1",
    subtitle: "기반 설계 & 환경 세팅",
    period: "1~2주",
    color: "#6366F1",
    icon: "🏗️",
    status: "start",
    tasks: [
      {
        category: "기술 스택 확정",
        color: "#6366F1",
        items: [
          { text: "프론트엔드: Next.js 14 (App Router)", tag: "추천" },
          { text: "백엔드: Next.js API Routes (풀스택 통합)", tag: "추천" },
          { text: "DB: Supabase (PostgreSQL + Auth + Storage)", tag: "추천" },
          { text: "결제: Stripe (글로벌 PG, 130개국 지원)", tag: "추천" },
          { text: "배포: Vercel (Next.js 최적화)", tag: "추천" },
          { text: "AI 개발툴: Cursor + Claude Code", tag: "필수" },
        ],
      },
      {
        category: "설계 작업",
        color: "#8B5CF6",
        items: [
          { text: "DB 스키마 설계 (상품/주문/회원/배송 테이블)", tag: "필수" },
          { text: "화면 와이어프레임 13개 (Figma 또는 v0.dev)", tag: "필수" },
          { text: "API 엔드포인트 목록 정리", tag: "필수" },
          { text: "국가별 배송비/관세 데이터 수집", tag: "필수" },
        ],
      },
      {
        category: "개발 환경",
        color: "#A78BFA",
        items: [
          { text: "GitHub 레포 생성 + 브랜치 전략 수립", tag: "" },
          { text: "Supabase 프로젝트 생성 + 테이블 생성", tag: "" },
          { text: "Vercel 연동 + 자동 배포 파이프라인 구축", tag: "" },
          { text: "환경변수(.env) 관리 체계 수립", tag: "" },
        ],
      },
    ],
  },
  {
    id: 2,
    name: "Phase 2",
    subtitle: "고객용 핵심 화면 개발",
    period: "3~6주",
    color: "#EC4899",
    icon: "🛍️",
    status: "build",
    tasks: [
      {
        category: "인증 시스템",
        color: "#EC4899",
        items: [
          { text: "회원가입 / 로그인 (Supabase Auth)", tag: "1순위" },
          { text: "Google / Facebook 소셜 로그인", tag: "1순위" },
          { text: "비회원 구매 플로우", tag: "2순위" },
          { text: "이메일 인증 / 비밀번호 찾기", tag: "" },
        ],
      },
      {
        category: "상품 탐색",
        color: "#F472B6",
        items: [
          { text: "홈 화면 (배너 + 카테고리 + 인기상품)", tag: "1순위" },
          { text: "카테고리 페이지 + 필터/정렬", tag: "1순위" },
          { text: "검색 + 검색결과 페이지", tag: "1순위" },
          { text: "상품 상세 페이지 (갤러리 + 성분 + 리뷰)", tag: "1순위" },
        ],
      },
      {
        category: "구매 플로우",
        color: "#FB7185",
        items: [
          { text: "장바구니 (배송비 자동 계산)", tag: "1순위" },
          { text: "주문/결제 (Stripe 연동)", tag: "1순위" },
          { text: "주문 완료 확인 화면", tag: "1순위" },
          { text: "국가별 배송 안내 페이지", tag: "2순위" },
        ],
      },
      {
        category: "마이페이지",
        color: "#F43F5E",
        items: [
          { text: "주문 내역 조회", tag: "1순위" },
          { text: "배송 트래킹 연동 (EasyPost 또는 17track API)", tag: "1순위" },
          { text: "위시리스트", tag: "2순위" },
          { text: "교환/환불 신청", tag: "2순위" },
          { text: "배송지 관리 / 언어·통화 설정", tag: "" },
        ],
      },
    ],
  },
  {
    id: 3,
    name: "Phase 3",
    subtitle: "관리자 어드민 개발",
    period: "2~3주",
    color: "#F59E0B",
    icon: "⚙️",
    status: "admin",
    tasks: [
      {
        category: "상품 관리",
        color: "#F59E0B",
        items: [
          { text: "상품 등록 (이미지 업로드 + 다국어 입력)", tag: "1순위" },
          { text: "상품 수정 / 삭제 / 노출 관리", tag: "1순위" },
          { text: "카테고리 / 브랜드 관리", tag: "1순위" },
          { text: "재고 수량 관리", tag: "2순위" },
        ],
      },
      {
        category: "주문 / CS 관리",
        color: "#FBBF24",
        items: [
          { text: "전체 주문 현황 대시보드", tag: "1순위" },
          { text: "송장번호 입력 / 배송 상태 업데이트", tag: "1순위" },
          { text: "교환환불 승인/거절 처리", tag: "1순위" },
          { text: "1:1 문의 답변", tag: "2순위" },
        ],
      },
      {
        category: "운영 관리",
        color: "#FCD34D",
        items: [
          { text: "회원 목록 조회", tag: "" },
          { text: "매출 현황 (일별/국가별)", tag: "2순위" },
          { text: "배너 / 공지사항 관리", tag: "" },
          { text: "쿠폰 생성 및 관리", tag: "" },
        ],
      },
    ],
  },
  {
    id: 4,
    name: "Phase 4",
    subtitle: "런칭 준비 & 품질 검증",
    period: "1~2주",
    color: "#10B981",
    icon: "🚀",
    status: "launch",
    tasks: [
      {
        category: "필수 법적/운영 사항",
        color: "#10B981",
        items: [
          { text: "개인정보처리방침 / 이용약관 (영문)", tag: "필수" },
          { text: "통신판매업 신고 (사업자 등록 선행 필요)", tag: "필수" },
          { text: "Stripe 계정 본인인증 + 사업자 등록", tag: "필수" },
          { text: "해외 직구 관련 수출 신고 절차 확인", tag: "필수" },
        ],
      },
      {
        category: "품질 검증",
        color: "#34D399",
        items: [
          { text: "실제 결제 테스트 (Stripe 테스트모드 → 라이브)", tag: "필수" },
          { text: "국가별 배송비 계산 검증 (미국/동남아/유럽)", tag: "필수" },
          { text: "모바일 반응형 전체 화면 점검", tag: "필수" },
          { text: "다국어(영문) 텍스트 오탈자 검수", tag: "필수" },
        ],
      },
      {
        category: "성능 & SEO",
        color: "#6EE7B7",
        items: [
          { text: "Core Web Vitals 최적화 (LCP, CLS)", tag: "" },
          { text: "상품 페이지 SEO 메타태그 설정", tag: "" },
          { text: "Google Analytics 4 연동", tag: "" },
          { text: "Sentry 에러 모니터링 연동", tag: "" },
        ],
      },
    ],
  },
  {
    id: 5,
    name: "Phase 5",
    subtitle: "런칭 후 성장 기능",
    period: "런칭 후 지속",
    color: "#06B6D4",
    icon: "📈",
    status: "growth",
    tasks: [
      {
        category: "전환율 향상",
        color: "#06B6D4",
        items: [
          { text: "리뷰/별점 시스템 고도화", tag: "" },
          { text: "K뷰티 루틴 가이드 + 피부타입 진단", tag: "" },
          { text: "브랜드 스토어 페이지", tag: "" },
          { text: "상품 추천 알고리즘 (구매 이력 기반)", tag: "" },
        ],
      },
      {
        category: "마케팅 도구",
        color: "#22D3EE",
        items: [
          { text: "이메일 마케팅 연동 (Klaviyo 또는 Mailchimp)", tag: "" },
          { text: "Instagram / TikTok 쇼핑 연동", tag: "" },
          { text: "쿠폰 / 첫구매 할인 자동화", tag: "" },
          { text: "인플루언서 제휴 링크 추적", tag: "" },
        ],
      },
    ],
  },
];

const stackItems = [
  { layer: "프론트엔드", tech: "Next.js 14", reason: "SEO + SSR + API Routes 통합, Vercel 최적화", color: "#6366F1" },
  { layer: "스타일링", tech: "Tailwind CSS", reason: "빠른 UI 개발, AI 툴과 궁합 최고", color: "#06B6D4" },
  { layer: "데이터베이스", tech: "Supabase", reason: "PostgreSQL + Auth + Storage + Realtime 올인원", color: "#10B981" },
  { layer: "결제", tech: "Stripe", reason: "130개국 지원, 글로벌 직구에 사실상 표준", color: "#F59E0B" },
  { layer: "배송추적", tech: "17track API", reason: "한국 택배 포함 전세계 700+ 운송사 지원", color: "#EC4899" },
  { layer: "이미지", tech: "Cloudinary", reason: "상품 이미지 최적화 + CDN 자동 처리", color: "#8B5CF6" },
  { layer: "배포", tech: "Vercel", reason: "자동 배포, Edge Network, 무료 플랜으로 시작 가능", color: "#64748B" },
  { layer: "AI 개발", tech: "Cursor + Claude Code", reason: "코드 생성/수정 속도 3~5배 향상, 1인 개발 핵심", color: "#FF6B9D" },
];

export default function RoadmapApp() {
  const [activePhase, setActivePhase] = useState(null);
  const [showStack, setShowStack] = useState(false);

  const totalWeeks = "8~13주";

  return (
    <div style={{ fontFamily: "'Noto Sans KR', 'Segoe UI', sans-serif", background: "#0f0f1a", minHeight: "100vh", color: "white" }}>
      {/* 헤더 */}
      <div style={{ padding: "36px 24px 24px", textAlign: "center", borderBottom: "1px solid #ffffff10" }}>
        <div style={{ fontSize: 12, letterSpacing: 3, color: "#888", marginBottom: 8, textTransform: "uppercase" }}>1인 개발자 · AI 툴 활용 · 실제 런칭 목표</div>
        <h1 style={{ fontSize: 24, fontWeight: 900, margin: "0 0 8px", background: "linear-gradient(90deg, #FF6B9D, #A78BFA, #06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          K뷰티 직구 플랫폼 개발 로드맵
        </h1>
        <div style={{ display: "inline-block", background: "#ffffff10", borderRadius: 20, padding: "6px 20px", fontSize: 13, color: "#aaa" }}>
          총 예상 기간: <strong style={{ color: "white" }}>{totalWeeks}</strong> · 5개 Phase
        </div>
      </div>

      {/* 타임라인 */}
      <div style={{ padding: "28px 20px", maxWidth: 860, margin: "0 auto" }}>

        {/* Phase 카드들 */}
        {phases.map((phase, i) => (
          <div key={phase.id} style={{ marginBottom: 16 }}>
            {/* 연결선 */}
            {i > 0 && (
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 4 }}>
                <div style={{ width: 2, height: 20, background: `linear-gradient(to bottom, ${phases[i-1].color}60, ${phase.color}60)` }} />
              </div>
            )}

            <div
              onClick={() => setActivePhase(activePhase === phase.id ? null : phase.id)}
              style={{
                background: activePhase === phase.id ? `${phase.color}15` : "#1a1a2e",
                border: `1.5px solid ${activePhase === phase.id ? phase.color : "#ffffff15"}`,
                borderRadius: 16,
                cursor: "pointer",
                transition: "all 0.25s",
                overflow: "hidden",
              }}
            >
              {/* 헤더 */}
              <div style={{ padding: "18px 22px", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: `${phase.color}20`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, flexShrink: 0,
                  border: `1px solid ${phase.color}40`,
                }}>
                  {phase.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                    <span style={{ fontSize: 12, color: phase.color, fontWeight: 700 }}>{phase.name}</span>
                    <span style={{
                      background: `${phase.color}25`, color: phase.color,
                      padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600,
                    }}>{phase.period}</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "white" }}>{phase.subtitle}</div>
                </div>
                <div style={{ color: "#555", fontSize: 18, transform: activePhase === phase.id ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
                  ▾
                </div>
              </div>

              {/* 상세 내용 */}
              {activePhase === phase.id && (
                <div style={{ padding: "0 22px 22px", borderTop: `1px solid ${phase.color}20` }}>
                  <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
                    {phase.tasks.map((task, ti) => (
                      <div key={ti} style={{ background: "#0f0f1a", borderRadius: 12, padding: "14px", border: `1px solid ${task.color}25` }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: task.color, marginBottom: 10, paddingBottom: 6, borderBottom: `1px solid ${task.color}20` }}>
                          {task.category}
                        </div>
                        {task.items.map((item, ii) => (
                          <div key={ii} style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 7 }}>
                            <span style={{ color: task.color, fontSize: 12, marginTop: 2, flexShrink: 0 }}>·</span>
                            <span style={{ fontSize: 12, color: "#ccc", lineHeight: 1.5, flex: 1 }}>{item.text}</span>
                            {item.tag && (
                              <span style={{
                                fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 4, flexShrink: 0,
                                background: item.tag === "필수" ? "#EF444420" : item.tag === "추천" ? "#10B98120" : item.tag === "1순위" ? `${task.color}25` : "#ffffff10",
                                color: item.tag === "필수" ? "#EF4444" : item.tag === "추천" ? "#10B981" : item.tag === "1순위" ? task.color : "#888",
                              }}>
                                {item.tag}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* 기술 스택 토글 */}
        <div style={{ marginTop: 28 }}>
          <button
            onClick={() => setShowStack(!showStack)}
            style={{
              width: "100%", padding: "16px", borderRadius: 14,
              background: showStack ? "#ffffff10" : "#1a1a2e",
              border: "1.5px solid #ffffff15",
              color: "white", fontSize: 15, fontWeight: 700,
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}
          >
            🔧 추천 기술 스택 보기
            <span style={{ color: "#555", transform: showStack ? "rotate(180deg)" : "none", transition: "transform 0.2s", display: "inline-block" }}>▾</span>
          </button>

          {showStack && (
            <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10 }}>
              {stackItems.map((s, i) => (
                <div key={i} style={{
                  background: "#1a1a2e", borderRadius: 12, padding: "14px",
                  border: `1px solid ${s.color}30`,
                }}>
                  <div style={{ fontSize: 10, color: "#666", marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>{s.layer}</div>
                  <div style={{ fontWeight: 800, fontSize: 14, color: s.color, marginBottom: 6 }}>{s.tech}</div>
                  <div style={{ fontSize: 11, color: "#999", lineHeight: 1.5 }}>{s.reason}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 1인 개발 핵심 팁 */}
        <div style={{
          marginTop: 20, background: "linear-gradient(135deg, #FF6B9D15, #A78BFA15)",
          border: "1px solid #FF6B9D30", borderRadius: 16, padding: "22px",
        }}>
          <div style={{ fontWeight: 800, fontSize: 14, color: "#FF6B9D", marginBottom: 14 }}>
            💡 1인 개발자 AI툴 활용 핵심 전략
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { icon: "🤖", title: "Cursor로 컴포넌트 생성", desc: "UI 화면은 Claude에게 와이어프레임 설명 후 코드 생성" },
              { icon: "🗄️", title: "Supabase로 백엔드 최소화", desc: "API Routes 최소화, DB 로직은 Supabase RLS 정책 활용" },
              { icon: "🧩", title: "v0.dev로 UI 프로토타입", desc: "Vercel의 v0.dev로 화면 초안 빠르게 생성 후 수정" },
              { icon: "📦", title: "Stripe + Supabase 조합", desc: "결제/인증/DB를 SaaS로 해결, 직접 구현 최소화" },
            ].map((tip, i) => (
              <div key={i} style={{ background: "#ffffff08", borderRadius: 10, padding: "12px" }}>
                <div style={{ fontSize: 18, marginBottom: 6 }}>{tip.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 12, color: "white", marginBottom: 4 }}>{tip.title}</div>
                <div style={{ fontSize: 11, color: "#999", lineHeight: 1.5 }}>{tip.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 월별 목표 요약 */}
        <div style={{ marginTop: 20, background: "#1a1a2e", borderRadius: 16, padding: "22px", border: "1px solid #ffffff10" }}>
          <div style={{ fontWeight: 800, fontSize: 14, color: "white", marginBottom: 14 }}>📅 월별 목표 요약</div>
          <div style={{ display: "flex", gap: 0 }}>
            {[
              { month: "1개월차", goal: "설계 완료\n+ 환경 세팅", color: "#6366F1" },
              { month: "2~3개월차", goal: "고객용\n핵심 화면 완성", color: "#EC4899" },
              { month: "3~4개월차", goal: "어드민\n완성", color: "#F59E0B" },
              { month: "4개월차 말", goal: "QA 완료\n소프트런칭", color: "#10B981" },
            ].map((m, i, arr) => (
              <div key={i} style={{ flex: 1, textAlign: "center", position: "relative" }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: `${m.color}30`, border: `2px solid ${m.color}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 8px", fontWeight: 800, fontSize: 12, color: m.color,
                }}>{i + 1}</div>
                <div style={{ fontSize: 10, color: "#888", marginBottom: 4 }}>{m.month}</div>
                <div style={{ fontSize: 11, color: "#ddd", fontWeight: 600, lineHeight: 1.5, whiteSpace: "pre-line" }}>{m.goal}</div>
                {i < arr.length - 1 && (
                  <div style={{
                    position: "absolute", top: 17, right: 0,
                    width: "50%", height: 2,
                    background: `linear-gradient(to right, ${m.color}60, ${arr[i+1].color}60)`,
                  }} />
                )}
                {i > 0 && (
                  <div style={{
                    position: "absolute", top: 17, left: 0,
                    width: "50%", height: 2,
                    background: `linear-gradient(to right, ${arr[i-1].color}60, ${m.color}60)`,
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>

        <p style={{ textAlign: "center", color: "#444", fontSize: 11, marginTop: 20 }}>
          각 Phase를 클릭하면 세부 작업 목록을 확인할 수 있습니다
        </p>
      </div>
    </div>
  );
}