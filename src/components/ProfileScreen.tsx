/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { User, Edit3, Settings, HelpCircle, FileText, LogOut, ChevronRight, Plus } from "lucide-react";

export default function ProfileScreen() {
  const [name, setName] = useState("김학생");
  const [role, setRole] = useState("2학년 3반 15번");
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("김학생");
  const [editRole, setEditRole] = useState("2학년 3반 15번");

  const [allergyAlert, setAllergyAlert] = useState(true);
  const [dailyMealAlert, setDailyMealAlert] = useState(true);
  const [allergens, setAllergens] = useState(["우유", "땅콩"]);
  const [showAddAllergen, setShowAddAllergen] = useState(false);
  const [newAllergen, setNewAllergen] = useState("");

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleEditSave = (e: React.FormEvent) => {
    e.preventDefault();
    setName(editName);
    setRole(editRole);
    setIsEditing(false);
    showToast("프로필이 성공적으로 변경되었습니다.");
  };

  const handleAddAllergen = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAllergen.trim() && !allergens.includes(newAllergen.trim())) {
      setAllergens([...allergens, newAllergen.trim()]);
      setNewAllergen("");
      setShowAddAllergen(false);
      showToast(`${newAllergen.trim()} 성분이 경고 목록에 추가되었습니다.`);
    }
  };

  const handleRemoveAllergen = (algToRemove: string) => {
    setAllergens(allergens.filter((alg) => alg !== algToRemove));
    showToast(`${algToRemove} 성분이 경고 목록에서 제거되었습니다.`);
  };

  return (
    <div className="space-y-6 pb-4">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-18 left-1/2 -translate-x-1/2 bg-[#3c5500] text-white px-5 py-3 rounded-xl shadow-active text-xs font-bold z-50 animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* 1. Profile Interactive Avatar Card with Gradient layout */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-[#DDE8B2] p-8 shadow-[0px_4px_20px_rgba(79,111,0,0.08)] flex flex-col items-center text-center border border-[#6B7F1A]/10">
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-md overflow-hidden bg-[#f1eee6]">
            <img
              alt="User Avatar"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7Fvsp0TKR-L-YHUa4sgl04VnctrTuSTH5UrXmLdY5CNvlBsqUupeHZMTxpCJ2vTVcea5k2MmjetA0YK-UqFLzZqc8-DpYFql8dGPOK1-s-gCxKL8juNzhxdCdayDarjrM2Mq5zAXGyhzv2GG4xUQ5E1oF5z4JqmPyIz4OR72s2gKOtOAi0lbnA2YHogimwJfjWgR540HM6Qhi4NDkshBTyPFKkuridLw7a_3L-fhRscGQhF1lOWQcCc-yBeQICNMIIi62kVlgAf8"
            />
          </div>
          
          <button
            onClick={() => {
              setEditName(name);
              setEditRole(role);
              setIsEditing(true);
            }}
            className="absolute bottom-0 right-0 bg-[#3c5500] text-white w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 border-white active:scale-90 transition-transform cursor-pointer hover:bg-[#4F6F00]"
            title="프로필 수정"
          >
            <Edit3 size={14} />
          </button>
        </div>

        {!isEditing ? (
          <div className="space-y-1 animate-fade-in">
            <h2 className="text-xl font-bold text-[#1c1c17]">{name}</h2>
            <p className="text-xs font-medium text-[#444939]">{role}</p>
          </div>
        ) : (
          <form onSubmit={handleEditSave} className="w-full max-w-xs space-y-3.5 mt-2 animate-fade-in">
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full text-center px-3 py-1.5 border border-[#c4c9b4] bg-white rounded-lg text-xs font-bold text-[#1c1c17] focus:outline-none focus:border-[#3c5500]"
              placeholder="이름"
              required
            />
            <input
              type="text"
              value={editRole}
              onChange={(e) => setEditRole(e.target.value)}
              className="w-full text-center px-3 py-1.5 border border-[#c4c9b4] bg-white rounded-lg text-xs text-[#444939] focus:outline-none focus:border-[#3c5500]"
              placeholder="학반번호"
              required
            />
            <div className="flex gap-2 justify-center">
              <button
                type="submit"
                className="bg-[#3c5500] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg cursor-pointer"
              >
                저장
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="bg-white text-[#747967] border border-[#c4c9b4] text-[11px] font-bold px-3 py-1.5 rounded-lg cursor-pointer"
              >
                취소
              </button>
            </div>
          </form>
        )}
      </section>

      {/* 2. Notification Configuration Row Column */}
      <div className="space-y-5">
        <h3 className="text-sm font-bold text-[#3c5500] px-1">알림 설정</h3>
        
        <div className="bg-white rounded-2xl p-5 custom-shadow space-y-4 border border-[#6B7F1A]/5">
          {/* Allergy Alert */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="font-bold text-sm text-[#1c1c17] block">
                  알레르기 경고 알림
                </span>
                <p className="text-[11px] text-[#747967]">
                  식단에 해당 성분 포함 시 경고해 드립니다.
                </p>
              </div>
              
              {/* Toggle switch slider */}
              <button
                onClick={() => {
                  const val = !allergyAlert;
                  setAllergyAlert(val);
                  showToast(val ? "알레르기 경고 알림이 켜졌습니다." : "알레르기 경고 알림이 꺼졌습니다.");
                }}
                className={`relative inline-flex items-center h-6 rounded-full w-12 transition-colors duration-200 cursor-pointer ${
                  allergyAlert ? "bg-[#3c5500]" : "bg-[#e5e2db]"
                }`}
              >
                <span
                  className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-200 ${
                    allergyAlert ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Configured allergy warning chips */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {allergens.map((alg) => (
                <span
                  key={alg}
                  onClick={() => handleRemoveAllergen(alg)}
                  className="bg-[#FFE7DD] hover:bg-[#ffdad6] text-[#ba1a1a] text-[10px] font-bold px-2.5 py-1 rounded-full cursor-pointer transition-colors flex items-center gap-1"
                  title="클릭하여 삭제"
                >
                  {alg} <span className="text-[9px] opacity-60">×</span>
                </span>
              ))}
              
              {!showAddAllergen ? (
                <button
                  onClick={() => setShowAddAllergen(true)}
                  className="bg-[#f1eee6] hover:bg-[#e5e2db] text-[#444939] text-[10px] font-bold px-2.5 py-1 rounded-full transition-colors flex items-center gap-0.5 border border-[#6B7F1A]/10 cursor-pointer"
                >
                  <Plus size={10} strokeWidth={3} />
                  <span>추가</span>
                </button>
              ) : (
                <form onSubmit={handleAddAllergen} className="inline-flex items-center gap-1 animate-fade-in">
                  <input
                    type="text"
                    value={newAllergen}
                    onChange={(e) => setNewAllergen(e.target.value)}
                    placeholder="예: 밀, 게, 토마토"
                    className="border border-[#c4c9b4] bg-white rounded-full text-[10px] px-2.5 py-0.5 max-w-[100px] text-[#1c1c17] focus:outline-none focus:border-[#3c5500]"
                    required
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="bg-[#3c5500] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full cursor-pointer"
                  >
                    추가
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddAllergen(false)}
                    className="text-[#747967] text-[11px] font-bold px-1"
                  >
                    취소
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="h-[1px] bg-[#EEF0EA]" />

          {/* Daily Menu Alert */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="font-bold text-sm text-[#1c1c17] block">일일 식단 알림</span>
              <span className="text-xs text-[#3c5500] font-bold flex items-center gap-1">
                매일 아침 8시 푸시 전송
              </span>
            </div>
            
            <button
              onClick={() => {
                const val = !dailyMealAlert;
                setDailyMealAlert(val);
                showToast(val ? "매일 알림 일정이 켜졌습니다." : "매일 알림 일정이 꺼졌습니다.");
              }}
              className={`relative inline-flex items-center h-6 rounded-full w-12 transition-colors duration-200 cursor-pointer ${
                dailyMealAlert ? "bg-[#3c5500]" : "bg-[#e5e2db]"
              }`}
            >
              <span
                className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-200 ${
                  dailyMealAlert ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Support and Help Links */}
      <div className="space-y-4 pt-1">
        <h3 className="text-sm font-bold text-[#3c5500] px-1">정보 및 지원</h3>
        
        <div className="bg-white rounded-2xl overflow-hidden custom-shadow border border-[#6B7F1A]/5">
          <button
            onClick={() => showToast("씨마스고등학교 영양실 고객센터 (02-1234-5678)로 문의하실 수 있습니다.")}
            className="w-full flex items-center justify-between p-4 bg-white hover:bg-[#FAF7EF] transition-colors border-b border-[#EEF0EA] text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <HelpCircle size={18} className="text-[#444939]" />
              <span className="font-bold text-sm text-[#1c1c17]">고객센터 / 문의하기</span>
            </div>
            <ChevronRight size={16} className="text-[#c4c9b4]" />
          </button>

          <button
            onClick={() => showToast("씨마스고등학교 급식 앱 이용약관을 준비하고 있습니다.")}
            className="w-full flex items-center justify-between p-4 bg-white hover:bg-[#FAF7EF] transition-colors border-b border-[#EEF0EA] text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <FileText size={18} className="text-[#444939]" />
              <span className="font-bold text-sm text-[#1c1c17]">이용약관</span>
            </div>
            <ChevronRight size={16} className="text-[#c4c9b4]" />
          </button>

          <button
            onClick={() => showToast("데모 버전에서는 로그아웃을 제공하지 않습니다.")}
            className="w-full flex items-center justify-between p-4 bg-white hover:bg-[#FFE7DD]/40 group transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <LogOut size={18} className="text-[#ba1a1a]" />
              <span className="font-bold text-sm text-[#ba1a1a]">로그아웃</span>
            </div>
            <ChevronRight size={16} className="text-[#ba1a1a]/40" />
          </button>
        </div>
      </div>
    </div>
  );
}
