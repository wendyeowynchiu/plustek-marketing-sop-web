import React, { useState } from 'react';
import { ChevronDown, ChevronRight, CheckCircle2, Circle, AlertTriangle, Info, FileText, Palette, Code, TestTube, Rocket, Database, Mail, ClipboardList, Clock, ExternalLink, Users, X, Image, Globe, FileSpreadsheet, Camera, Award, RotateCcw } from 'lucide-react';

const PlannerSOP = () => {
  const [expandedSteps, setExpandedSteps] = useState({ 1: true });
  const [checkedItems, setCheckedItems] = useState({});
  const [activeTab, setActiveTab] = useState('new');
  const [showFilterSpec, setShowFilterSpec] = useState(false);
  const [showImageSpec, setShowImageSpec] = useState(false);
  const [showFormExample, setShowFormExample] = useState(false);
  const [codingFlowType, setCodingFlowType] = useState('apply');

  const toggleStep = (stepId) => {
    setExpandedSteps(prev => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const toggleCheck = (itemId) => {
    setCheckedItems(prev => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  // Modal Component
  const Modal = ({ isOpen, onClose, title, children, wide }) => {
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto" onClick={onClose}>
        <div className={`bg-white rounded-xl ${wide ? 'max-w-4xl' : 'max-w-lg'} w-full my-4 flex flex-col max-h-[90vh]`} onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between p-4 border-b border-slate-200 flex-shrink-0">
            <h3 className="font-semibold text-slate-800">{title}</h3>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-4 overflow-y-auto flex-grow">{children}</div>
        </div>
      </div>
    );
  };

  const CheckItem = ({ id, children, sub }) => (
    <label className={`flex items-start gap-3 p-3 ${sub ? 'ml-6 bg-slate-50' : 'bg-white'} rounded-lg cursor-pointer hover:shadow-sm transition-shadow border border-slate-100`}>
      <button onClick={(e) => { e.preventDefault(); toggleCheck(id); }} className="flex-shrink-0 mt-0.5">
        {checkedItems[id] ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Circle className="w-5 h-5 text-slate-300" />}
      </button>
      <div className={`flex-grow text-sm ${checkedItems[id] ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
        {children}
      </div>
    </label>
  );

  const InfoBox = ({ type = 'info', children }) => {
    const styles = {
      info: 'bg-blue-50 border-blue-400 text-blue-800',
      warning: 'bg-amber-50 border-amber-400 text-amber-800',
      important: 'bg-red-50 border-red-400 text-red-800',
      tip: 'bg-green-50 border-green-400 text-green-800'
    };
    const icons = {
      info: <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />,
      warning: <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />,
      important: <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />,
      tip: <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
    };
    return (
      <div className={`${styles[type]} border-l-4 rounded-r-lg p-3 flex gap-2 text-sm my-3`}>
        {icons[type]}
        <div>{children}</div>
      </div>
    );
  };

  const ExternalLinkButton = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" 
       className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline text-sm">
      {children}
      <ExternalLink className="w-3 h-3" />
    </a>
  );

  const StepCard = ({ step, title, icon: Icon, color, children, optional }) => {
    const isExpanded = expandedSteps[step];
    return (
      <div className={`bg-white rounded-xl shadow-sm overflow-hidden border ${optional ? 'border-dashed border-slate-300' : 'border-slate-200'}`}>
        <button onClick={() => toggleStep(step)} className="w-full p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
          <div className={`${color} w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 ${optional ? 'opacity-70' : ''}`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div className="flex-grow text-left">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-400">STEP {step}</span>
              {optional && <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded">如有需要</span>}
            </div>
            <h3 className="text-base font-semibold text-slate-800">{title}</h3>
          </div>
          <div className="text-slate-400">
            {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </div>
        </button>
        {isExpanded && <div className="border-t border-slate-100 p-4 bg-slate-50 space-y-3">{children}</div>}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-4 md:p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-1">📋 Marketing Team Webpage SOP</h1>
          <p className="text-slate-500 text-sm">Product Webpage Launch Procedure</p>
        </div>

        {/* Tab Switch */}
        <div className="bg-white rounded-xl p-1 flex mb-6 shadow-sm">
          <button
            onClick={() => setActiveTab('new')}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${activeTab === 'new' ? 'bg-blue-500 text-white shadow' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            🆕 全新網頁上架
          </button>
          <button
            onClick={() => setActiveTab('modify')}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${activeTab === 'modify' ? 'bg-purple-500 text-white shadow' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            ✏️ 修改現有網頁
          </button>
        </div>

        {/* 產品網頁結構說明 */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h3 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <Database className="w-4 h-4" /> 產品網頁架構說明
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="bg-orange-50 rounded-lg p-3">
              <div className="font-medium text-orange-700 mb-1">分類頁正式上架</div>
              <div className="text-orange-600 text-xs">
                需準備產品圖<br/>
                確認 Spec Center<br/>已於上下架勾選
              </div>
              <div className="mt-2">
                <ExternalLinkButton href="http://plustek.com.tw/spec-center/global/program/spec-center.php">
                  Spec Center
                </ExternalLinkButton>
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="font-medium text-blue-700 mb-1">Feature 頁</div>
              <div className="text-blue-600 text-xs">設計師主要設計頁面</div>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <div className="font-medium text-green-700 mb-1">Spec 頁</div>
              <div className="text-green-600 text-xs">需準備 5 組圖片<br/>(大圖+小圖)</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="font-medium text-purple-700 mb-1">Support 頁</div>
              <div className="text-purple-600 text-xs">Driver, Software, Manual<br/><strong>企劃負責：Leaflet</strong></div>
            </div>
          </div>
          <InfoBox type="warning">
            產品要完整顯示於網站，需先確認 <strong>Spec Center</strong> 內已建立該產品資料並勾選上架地區
          </InfoBox>
        </div>

        {/* Filter Image Spec Modal */}
        <Modal isOpen={showFilterSpec} onClose={() => setShowFilterSpec(false)} title="📷 Filter 圖片規格" wide>
          <div className="grid md:grid-cols-2 gap-6">
            {/* 左側：基本規格 */}
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-medium text-slate-700 mb-2">圖片尺寸</div>
                <div className="text-2xl font-bold text-blue-600">350 x 200 px</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-medium text-slate-700 mb-2">檔案格式</div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">.png</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">.webp</span>
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-medium text-slate-700 mb-2">命名規則</div>
                <p className="text-sm text-slate-600 mb-2">根據產品網址命名</p>
                <div className="bg-white rounded border border-slate-200 p-3 font-mono text-sm">
                  <div className="text-slate-500">範例：</div>
                  <div className="text-green-600">ephoto-z300.png</div>
                  <div className="text-green-600">ephoto-z300.webp</div>
                </div>
              </div>
              <div className="bg-blue-50 rounded-lg p-3 text-sm text-blue-800">
                <strong>總計：</strong>共需準備 2 個檔案（png + webp 各一）
              </div>
            </div>

            {/* 右側：拍攝角度與特殊規則 */}
            <div className="space-y-4">
              {/* 官方統一角度 */}
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <div className="font-medium text-amber-800 mb-3 flex items-center gap-2">
                  <Camera className="w-4 h-4" />
                  官方統一角度
                </div>
                <div className="bg-white rounded-lg p-4 border border-amber-100">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <RotateCcw className="w-8 h-8 text-amber-600" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-amber-700">往左 45 度</div>
                      <div className="text-sm text-amber-600">需帶紙/文件</div>
                    </div>
                  </div>
                  <div className="mt-3 bg-slate-100 rounded h-20 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-12 bg-gradient-to-b from-slate-200 to-slate-300 rounded-sm mx-auto relative transform -skew-x-12">
                        <div className="absolute -top-1 left-2 right-2 h-4 bg-white rounded-t transform skew-x-6"></div>
                      </div>
                      <div className="text-xs text-slate-500 mt-1">← 45°</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 右上角帶 SW 的產品 */}
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="font-medium text-purple-800 mb-2">🏷️ 右上角帶軟體標誌的產品</div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">eBookScan</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">BookMaker</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Image Express</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">SmartScan</span>
                  <span className="px-2 py-1 bg-slate-200 text-slate-500 rounded text-xs">之後有的再加入...</span>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-2 text-xs text-red-700">
                  <strong>⚠️ 重要：</strong>右上角有帶軟體的產品，在 Spec Center <strong>不要勾選「NEW」</strong>（會遮到軟體標誌）
                </div>
              </div>
            </div>
          </div>
        </Modal>

        {/* Spec Image Spec Modal */}
        <Modal isOpen={showImageSpec} onClose={() => setShowImageSpec(false)} title="🖼️ Spec 圖片規格（共 5 組）" wide>
          <div className="space-y-5 pb-4">
            {/* 基本規格 - 橫向排列 */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="font-medium text-blue-700 text-sm mb-1">大圖 (L)</div>
                <div className="text-lg font-bold text-blue-600">1600 x 1200 px</div>
                <div className="text-xs text-blue-500">300 dpi</div>
              </div>
              <div className="bg-green-50 rounded-lg p-3">
                <div className="font-medium text-green-700 text-sm mb-1">小圖 (S)</div>
                <div className="text-lg font-bold text-green-600">240 x 180 px</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <div className="font-medium text-slate-700 text-sm mb-1">檔案格式</div>
                <div className="flex gap-2 mt-1">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">.jpg</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">.webp</span>
                </div>
              </div>
            </div>

            {/* 5張圖角度定義 */}
            <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
              <div className="font-medium text-amber-800 mb-3 flex items-center gap-2">
                <Camera className="w-4 h-4" />
                每張圖的角度與命名定義
              </div>
              <div className="grid grid-cols-5 gap-2">
                <div className="bg-white rounded-lg p-2 text-center border border-amber-100">
                  <div className="font-bold text-amber-700">L_1</div>
                  <div className="text-xs text-slate-600">正面</div>
                  <div className="w-8 h-5 bg-slate-300 rounded mx-auto mt-1"></div>
                </div>
                <div className="bg-white rounded-lg p-2 text-center border border-amber-100">
                  <div className="font-bold text-amber-700">L_2</div>
                  <div className="text-xs text-slate-600">左 45°</div>
                  <div className="text-xs text-green-600 font-medium">📄 帶文件</div>
                  <div className="w-8 h-5 bg-slate-300 rounded mx-auto mt-1 transform -skew-x-12"></div>
                </div>
                <div className="bg-white rounded-lg p-2 text-center border border-amber-100">
                  <div className="font-bold text-amber-700">L_3</div>
                  <div className="text-xs text-slate-600">左 or 右</div>
                  <div className="text-xs text-slate-400">(擇一)</div>
                  <div className="w-3 h-5 bg-slate-300 rounded mx-auto mt-1"></div>
                </div>
                <div className="bg-white rounded-lg p-2 text-center border border-amber-100">
                  <div className="font-bold text-amber-700">L_4</div>
                  <div className="text-xs text-slate-600">右 45°</div>
                  <div className="text-xs text-green-600 font-medium">📄 帶文件</div>
                  <div className="w-8 h-5 bg-slate-300 rounded mx-auto mt-1 transform skew-x-12"></div>
                </div>
                <div className="bg-white rounded-lg p-2 text-center border border-amber-100">
                  <div className="font-bold text-amber-700">L_5</div>
                  <div className="text-xs text-slate-600">後</div>
                  <div className="w-8 h-5 bg-slate-400 rounded mx-auto mt-1"></div>
                </div>
              </div>
            </div>

            {/* 文件版本說明 */}
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <div className="font-medium text-blue-800 mb-1 text-sm">📁 關於文件版本</div>
              <div className="text-xs text-blue-700">
                <p>• 上 Spec 網頁使用<strong>沒有文件</strong>的版本</p>
                <p>• 設計師需<strong>另外準備一組有放文件的版本</strong>放在 FTP 上</p>
              </div>
            </div>

            {/* 命名規則 */}
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="font-medium text-slate-700 mb-2">命名規則</div>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 mb-3">
                <code className="text-amber-800 text-sm font-medium">[產品名]_[尺寸]_[L/S]_[編號].[格式]</code>
                <div className="text-xs text-amber-600 mt-1">⚠️ 產品名請<strong>以網址為主</strong></div>
              </div>
              
              <div className="text-sm text-slate-600 mb-2">如何確認命名？查看產品網址：</div>
              <div className="bg-white rounded border border-slate-200 p-2 font-mono text-xs text-slate-500 mb-3">
                https://plustek.com/us/products/.../<span className="text-green-600 font-bold">securescan-x-cube1000</span>/
              </div>

              <div className="bg-white rounded border border-slate-200 p-3 font-mono text-xs">
                <div className="text-slate-500 mb-2">範例 1：OpticFilm 120</div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-3">
                  <div className="text-blue-600">opticfilm-120_1600x1200_L_1.jpg</div>
                  <div className="text-green-600">opticfilm-120_240x180_S_1.jpg</div>
                  <div className="text-blue-600">opticfilm-120_1600x1200_L_1.webp</div>
                  <div className="text-green-600">opticfilm-120_240x180_S_1.webp</div>
                </div>
                
                <div className="border-t border-slate-200 pt-2 mt-2">
                  <div className="text-slate-500 mb-2">範例 2：SecureScan X-Cube 1000</div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    <div className="text-blue-600">securescan-x-cube1000_1600x1200_L_1.jpg</div>
                    <div className="text-green-600">securescan-x-cube1000_240x180_S_1.jpg</div>
                    <div className="text-blue-600">securescan-x-cube1000_1600x1200_L_1.webp</div>
                    <div className="text-green-600">securescan-x-cube1000_240x180_S_1.webp</div>
                  </div>
                </div>
                
                <div className="text-slate-400 mt-2 pt-2 border-t border-slate-100">...依此類推至第 5 張（_2, _3, _4, _5）</div>
              </div>
            </div>

            {/* 總計 */}
            <div className="bg-amber-50 rounded-lg p-3 text-sm text-amber-800">
              <strong>總計：</strong>每張圖需 4 個檔案（大圖 jpg/webp + 小圖 jpg/webp）<br/>
              5 組圖片 × 4 個檔案 = <strong>共 20 個檔案</strong>
            </div>
          </div>
        </Modal>

        {/* 程式申請單範例 Modal */}
        <Modal isOpen={showFormExample} onClose={() => setShowFormExample(false)} title="📝 程式新增&修改申請單 填寫範例" wide>
          <div className="space-y-4">
            <div className="border border-slate-300 rounded-lg overflow-hidden">
              {/* 表頭 */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center py-3">
                <div className="text-lg font-bold">精益科技股份有限公司</div>
                <div className="text-blue-200">程式新增&修改申請單</div>
              </div>
              
              {/* 基本資訊 */}
              <div className="grid grid-cols-2 border-b border-slate-200 text-sm">
                <div className="border-r border-slate-200">
                  <div className="grid grid-cols-3">
                    <div className="bg-slate-100 px-3 py-2 font-medium border-b border-slate-200">編號:</div>
                    <div className="col-span-2 px-3 py-2 border-b border-slate-200 text-purple-600">程26020201</div>
                  </div>
                  <div className="grid grid-cols-3">
                    <div className="bg-slate-100 px-3 py-2 font-medium border-b border-slate-200">需求人員:</div>
                    <div className="col-span-2 px-3 py-2 border-b border-slate-200">Wendy Chiu/Plustek</div>
                  </div>
                  <div className="grid grid-cols-3">
                    <div className="bg-slate-100 px-3 py-2 font-medium border-b border-slate-200">系統別:</div>
                    <div className="col-span-2 px-3 py-2 border-b border-slate-200">Web</div>
                  </div>
                  <div className="grid grid-cols-3">
                    <div className="bg-slate-100 px-3 py-2 font-medium">相關部門:</div>
                    <div className="col-span-2 px-3 py-2 text-purple-600">Marketing Team</div>
                  </div>
                </div>
                <div>
                  <div className="grid grid-cols-3">
                    <div className="bg-slate-100 px-3 py-2 font-medium border-b border-slate-200">申請日期:</div>
                    <div className="col-span-2 px-3 py-2 border-b border-slate-200 text-purple-600">02/02/2026</div>
                  </div>
                  <div className="grid grid-cols-3">
                    <div className="bg-slate-100 px-3 py-2 font-medium border-b border-slate-200">需求部門:</div>
                    <div className="col-span-2 px-3 py-2 border-b border-slate-200 text-purple-600">行銷企劃部</div>
                  </div>
                  <div className="grid grid-cols-3">
                    <div className="bg-slate-100 px-3 py-2 font-medium border-b border-slate-200">程式名稱:</div>
                    <div className="col-span-2 px-3 py-2 border-b border-slate-200 text-purple-600">Image Express 影片上線</div>
                  </div>
                  <div className="grid grid-cols-3">
                    <div className="bg-slate-100 px-3 py-2 font-medium">需求程度:</div>
                    <div className="col-span-2 px-3 py-2 text-purple-600">一般</div>
                  </div>
                </div>
              </div>

              {/* 需求事項 */}
              <div className="border-b border-slate-200">
                <div className="bg-slate-100 px-3 py-2 font-medium text-sm border-b border-slate-200">需求事項:</div>
                <div className="px-3 py-3 text-sm bg-yellow-50">
                  <p className="mb-2">Image Express 相關影片上線需求說明：下列機種只要產品頁面上已有上線區域，該區域都需要一併上線對應的 Image Express 相關影片。</p>
                  <p className="text-slate-500 text-xs mb-3">（以下列出需上線之影片皆為英文版本，影片標題與文字說明之翻譯已整理於附表中。）</p>
                  <p className="mb-1">以下機種需建立或更新 Video 頁面：</p>
                  <ol className="list-decimal ml-5 text-sm space-y-1">
                    <li>Software - Image Express</li>
                    <li>OS1680（Image Express）</li>
                    <li>OS2700（Image Express）</li>
                  </ol>
                </div>
              </div>

              {/* 功用效益 */}
              <div className="border-b border-slate-200">
                <div className="bg-slate-100 px-3 py-2 font-medium text-sm border-b border-slate-200">功用效益:</div>
                <div className="px-3 py-3 text-sm bg-green-50">
                  <ol className="list-decimal ml-5 space-y-1">
                    <li>提升產品相關影片曝光與觀看流量</li>
                    <li>確保新軟體上線時，客戶可於官網快速取得對應操作與說明影片</li>
                    <li>透過觀看率與使用行為數據，作為後續軟體優化與其他 supporting materials 改善之參考依據</li>
                  </ol>
                </div>
              </div>

              {/* 流程說明 */}
              <div className="border-b border-slate-200">
                <div className="bg-slate-100 px-3 py-2 font-medium text-sm border-b border-slate-200">流程說明:</div>
                <div className="px-3 py-3 text-sm">如附件</div>
              </div>

              {/* 附件 */}
              <div>
                <div className="bg-slate-100 px-3 py-2 font-medium text-sm border-b border-slate-200">附件:</div>
                <div className="px-3 py-3 flex gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-8 h-8 bg-yellow-100 rounded flex items-center justify-center">📁</div>
                    <span className="text-blue-600 underline">Image Express Video TN.zip</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">📊</div>
                    <span className="text-blue-600 underline">Image Express Video 上架台.xlsx</span>
                  </div>
                </div>
              </div>
            </div>

            <InfoBox type="tip">
              <strong>填寫技巧：</strong>將 Email 中發出的完整內容，填入對應的欄位即可
            </InfoBox>
          </div>
        </Modal>

        {/* Main Flow */}
        <div className="space-y-4">
          
          {/* STEP 1: 設計階段 */}
          <StepCard step={1} title="設計階段" icon={Palette} color="bg-pink-500">
            <CheckItem id="1-1">
              <strong>Notes 開立設計單</strong>
              <div className="text-xs text-slate-500 mt-1">發送設計需求給設計師</div>
            </CheckItem>
            <CheckItem id="1-1b">
              <div className="flex items-center gap-2 flex-wrap">
                <span>於</span>
                <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BMARKETING-CREATIVE-PRIORITIES%7D">
                  Marketing Creative Priorities.xlsx
                </ExternalLinkButton>
                <span>填寫登記</span>
              </div>
            </CheckItem>
            <CheckItem id="1-2">設計師提供初版 → 企劃確認/修改</CheckItem>
            <CheckItem id="1-3"><strong>確認 PC 版設計</strong></CheckItem>
            <CheckItem id="1-4">設計師製作 RWD 版本</CheckItem>
            <CheckItem id="1-5"><strong>確認 RWD 版設計</strong></CheckItem>
            <CheckItem id="1-6">
              請設計師上傳完整 <strong>PSD 至 IXD (FTP)</strong>
              <div className="text-xs text-slate-500 mt-1">確認檔案完整後取得 IXD 網址</div>
            </CheckItem>
            <CheckItem id="1-7">
              <strong>Notes 設計單結案</strong>
            </CheckItem>
            <CheckItem id="1-8">
              <div className="flex items-center gap-2 flex-wrap">
                <span>於</span>
                <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BMARKETING-CREATIVE-PRIORITIES%7D">
                  Marketing Creative Priorities.xlsx
                </ExternalLinkButton>
                <span>填寫 Design 狀態<strong>「結案」</strong></span>
              </div>
            </CheckItem>
            
            {/* 只有全新網頁才顯示設計師準備素材 */}
            {activeTab === 'new' && (
              <div className="bg-white rounded-lg p-3 mt-3">
                <div className="text-sm font-medium text-slate-700 mb-3">📦 請設計師一併準備：</div>
                <div className="space-y-2">
                  <div 
                    onClick={() => setShowFilterSpec(true)}
                    className="flex items-center justify-between p-2 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Image className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-blue-700">Filter 圖片（共 2 張：png + webp）</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-blue-400" />
                  </div>
                  <div 
                    onClick={() => setShowImageSpec(true)}
                    className="flex items-center justify-between p-2 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Image className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-700">Spec 圖片（共 5 組 = 20 張檔案）</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-green-400" />
                  </div>
                </div>
                <div className="text-xs text-slate-500 mt-2">👆 點擊查看詳細規格</div>
              </div>
            )}

            <InfoBox type="tip">
              設計完成後才會進入 Coding 階段，請預留足夠溝通修改時間
            </InfoBox>
          </StepCard>

          {/* STEP 2: 準備文件 */}
          <StepCard step={2} title="準備發包文件" icon={FileText} color="bg-amber-500">
            <CheckItem id="2-1">
              <div className="flex items-center gap-2 flex-wrap">
                <strong>填寫 SEO 表格</strong>
                <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BWEBPAGE-SEO-SAMPLE%7D">
                  Webpage SEO Sample.xlsx
                </ExternalLinkButton>
              </div>
              <div className="text-xs text-slate-500 mt-1">Meta description, Schema, Image alt, Image title 等</div>
            </CheckItem>
            
            <CheckItem id="2-1b">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-500" />
                <strong>在地化 Web Content / 翻譯</strong>
              </div>
              <div className="text-xs text-slate-500 mt-1">各語系內容翻譯與文化調適</div>
            </CheckItem>

            {/* 只有全新網頁才顯示 Leaflet */}
            {activeTab === 'new' && (
              <>
                <CheckItem id="2-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <strong>準備 Leaflet 檔案（如有需要）</strong>
                    <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BSAMPLE-LEAFLET-UPLOAD%7D">
                      Leaflet 上架表格範本
                    </ExternalLinkButton>
                  </div>
                </CheckItem>
                <div className="ml-8 bg-blue-50 rounded-lg p-3 text-sm text-blue-800">
                  如需一併上架 Leaflet：
                  <ol className="list-decimal ml-4 mt-1 space-y-1 text-xs">
                    <li>依 Step 1 流程開立 Notes 設計申請單</li>
                    <li>設計確認後填寫 <strong>Leaflet 上架表格</strong></li>
                  </ol>
                </div>
              </>
            )}

            <CheckItem id="2-3">確認 IXD 網址可正常存取</CheckItem>

            {/* 修改現有網頁：示意圖放在確認上架地區前 */}
            {activeTab === 'modify' && (
              <CheckItem id="2-3b">
                <strong>準備修改示意圖</strong>
                <div className="text-xs text-slate-500 mt-1">清楚的示意圖，<strong>圈起來標示</strong>修改位置，讓人一目瞭然</div>
              </CheckItem>
            )}

            <CheckItem id="2-4">
              <strong>確認上架地區</strong>
              <div className="text-xs text-slate-500 mt-1">列出需要上架的所有地區/語系</div>
            </CheckItem>

            {activeTab === 'new' && (
              <InfoBox type="info">
                <strong>地區差異請特別註明：</strong><br/>
                • 圖片本地化差異（如某地區圖片不同）<br/>
                • 單位差異（美國用 inch/lbs，其他地區用 mm/kg）<br/>
                • 文案差異
              </InfoBox>
            )}
          </StepCard>

          {/* STEP 3: 發信給 Coding */}
          <StepCard step={3} title="發信給 Coding Team" icon={Mail} color="bg-blue-500">
            <CheckItem id="3-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span>⭐ 確認已登記至</span>
                <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BMARKETING-CREATIVE-PRIORITIES%7D">
                  Marketing Creative Priorities.xlsx
                </ExternalLinkButton>
              </div>
            </CheckItem>
            
            <div className="bg-amber-50 rounded-lg p-3 text-sm my-3">
              <div className="font-medium text-amber-800 mb-2">📝 填寫注意事項：</div>
              <ul className="text-amber-700 space-y-1 text-xs">
                <li>• <strong>DEADLINE</strong> = 結案/上線/預計完成 時間</li>
                <li>• Design Deadline ≠ Coding Deadline（Design 要先完成）</li>
                <li>• 需將<strong>溝通時間</strong>算入，勿定不切實際的時間</li>
                <li>• 參考：網頁一個 PAGE 約需<strong>一週</strong>出第一版</li>
                <li>• <strong>Deadline 請先與主管確認</strong></li>
              </ul>
            </div>

            <InfoBox type="warning">
              如發現時程與其他案件衝突，請先與 <strong>Joanne</strong> 確認，<br/>
              並與其他排隊中的企劃或主管溝通調整
            </InfoBox>

            <CheckItem id="3-2">
              <strong>發信給 Coding Team（Joanne）</strong>
            </CheckItem>

            <div className="bg-white rounded-lg p-3 border border-slate-200">
              <div className="text-sm font-medium text-slate-700 mb-2">📧 Email 需包含：</div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <div className="flex items-center gap-2 flex-wrap">
                    <span>SEO 表格</span>
                    <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BWEBPAGE-SEO-SAMPLE%7D">
                      範本
                    </ExternalLinkButton>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span>IXD 網址（PSD 位置）</span>
                </div>
                {activeTab === 'new' && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <div className="flex items-center gap-2 flex-wrap">
                      <span>Leaflet + 對照表格（如有）</span>
                      <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BSAMPLE-LEAFLET-UPLOAD%7D">
                        範本
                      </ExternalLinkButton>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span>需上架地區清單</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <div>
                    <span>需上架頁面 {activeTab === 'modify' && <span className="text-slate-500">(如有)</span>}</span>
                    <div className="text-xs text-slate-500 mt-0.5">
                      預設：Feature, Spec, Support<br/>
                      如有 Video / Where to Buy 頁面請提出並說明內容
                    </div>
                  </div>
                </div>
                {activeTab === 'new' && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>地區差異說明（如有）</span>
                  </div>
                )}
                {activeTab === 'modify' && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>修改示意圖（圈出標示）</span>
                  </div>
                )}
              </div>
            </div>
          </StepCard>

          {/* STEP 4: Coding 作業 */}
          <StepCard step={4} title="Coding 作業 & 單據" icon={Code} color="bg-green-500">
            <div className="text-sm text-slate-600 mb-3">Joanne 會依需求選擇開立單據類型，請點選查看對應流程：</div>
            
            {/* Toggle between 程式申請單 and 紀錄單 */}
            <div className="bg-white rounded-lg p-1 flex mb-4 border border-slate-200">
              <button
                onClick={() => setCodingFlowType('apply')}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all ${codingFlowType === 'apply' ? 'bg-blue-500 text-white shadow' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                📝 程式申請單
              </button>
              <button
                onClick={() => setCodingFlowType('record')}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all ${codingFlowType === 'record' ? 'bg-gray-600 text-white shadow' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                📋 紀錄單
              </button>
            </div>

            {codingFlowType === 'apply' && (
              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-3 text-sm text-blue-800">
                  <div className="font-medium mb-2">程式申請單流程：</div>
                </div>
                <CheckItem id="4-a1">
                  Notes 收到<strong>「程式新增&修改申請單 XXXXX 需求開立通知」</strong>
                </CheckItem>
                <CheckItem id="4-a2">
                  <div>填寫申請單內容：</div>
                  <ul className="text-xs text-slate-500 mt-1 ml-4 list-disc space-y-0.5">
                    <li>相關部門</li>
                    <li>需求事項</li>
                    <li>功用效益</li>
                    <li>流程說明</li>
                    <li>附件</li>
                  </ul>
                  <div className="mt-2">
                    <button 
                      onClick={() => setShowFormExample(true)}
                      className="text-xs text-blue-600 hover:text-blue-800 underline flex items-center gap-1"
                    >
                      👆 點擊查看填寫範例
                    </button>
                  </div>
                </CheckItem>
                <div className="ml-8 bg-green-50 rounded-lg p-2 text-xs text-green-800">
                  💡 <strong>技巧：</strong>將 Email 中發出的完整內容，填入對應的欄位即可
                </div>
                <CheckItem id="4-a3">
                  審核者填寫 <strong>Susan</strong>，即可開立
                </CheckItem>
                <CheckItem id="4-a4">
                  <strong>等待簽核完成</strong>
                  <div className="text-xs text-slate-500 mt-1">⚠️ 注意追蹤審核情況，簽核完成後 MIS 才算正式收到此需求</div>
                </CheckItem>
                <CheckItem id="4-a5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span>至</span>
                    <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BMARKETING-CREATIVE-PRIORITIES%7D">
                      Marketing Creative Priorities.xlsx
                    </ExternalLinkButton>
                    <span>更新狀態</span>
                  </div>
                </CheckItem>
              </div>
            )}

            {codingFlowType === 'record' && (
              <div className="space-y-3">
                <div className="bg-gray-100 rounded-lg p-3 text-sm text-gray-700">
                  <div className="font-medium mb-2">紀錄單流程：</div>
                  <div className="text-xs">適用於小修改或測試需求</div>
                </div>
                <CheckItem id="4-b1">
                  Notes 收到<strong>「[PIC] [Request Title] 問題，MIS 處理中」</strong>
                </CheckItem>
                <CheckItem id="4-b2">
                  透過 <strong>Email 溝通測試修改</strong>
                </CheckItem>
                <CheckItem id="4-b3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span>至</span>
                    <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BMARKETING-CREATIVE-PRIORITIES%7D">
                      Marketing Creative Priorities.xlsx
                    </ExternalLinkButton>
                    <span>更新狀態</span>
                  </div>
                </CheckItem>
              </div>
            )}
          </StepCard>

          {/* STEP 5: 測試階段 */}
          <StepCard step={5} title="測試階段" icon={TestTube} color="bg-orange-500">
            <CheckItem id="5-1">
              <strong>Joanne 提供英文版測試</strong>
              <div className="text-xs text-slate-500 mt-1">程式申請單會透過 Notes 收到測試單</div>
            </CheckItem>

            <div className="bg-white rounded-lg p-3 border border-slate-200 my-3">
              <div className="text-sm font-medium text-slate-700 mb-2">🔄 測試流程：</div>
              <div className="text-sm text-slate-600 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded text-xs font-medium">NG</span>
                  <span>有問題 → 按 NG → 填寫修改內容 → 傳送通知</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded text-xs font-medium">OK</span>
                  <span>沒問題 → 進入下一步</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">修改完成後會收到新的測試單，重複此流程</div>
              </div>
            </div>

            <CheckItem id="5-2"><strong>確認英文版/美國版沒問題</strong></CheckItem>
            
            <InfoBox type="important">
              如為<strong>全區上架</strong>，確認英文版後須<strong>回覆可上架其他語系</strong>
            </InfoBox>

            <CheckItem id="5-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span>至</span>
                <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BMARKETING-CREATIVE-PRIORITIES%7D">
                  Marketing Creative Priorities.xlsx
                </ExternalLinkButton>
                <span>更新狀態（其他語系製作中）</span>
              </div>
            </CheckItem>
            <CheckItem id="5-4"><strong>逐一確認各語系版本</strong></CheckItem>
            <CheckItem id="5-5">全語系確認完成</CheckItem>
          </StepCard>

          {/* STEP 6: 上線 - 全新網頁完整版 / 修改網頁簡化版 */}
          {activeTab === 'new' ? (
            <StepCard step={6} title="上線 & 後台同步" icon={Rocket} color="bg-purple-500">
              <CheckItem id="6-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span>至</span>
                  <ExternalLinkButton href="http://plustek.com.tw/spec-center/global/program/spec-center.php">
                    Spec Center
                  </ExternalLinkButton>
                  <span>勾選需上架地區</span>
                </div>
              </CheckItem>
              
              {/* Spec Center 示意圖 */}
              <div className="bg-white rounded-lg p-3 border border-slate-200 my-2">
                <div className="text-xs text-slate-500 mb-2">Spec Center 上架地區設定示意：</div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-orange-100">
                        <th className="border border-orange-200 px-2 py-1 text-left">上架國家</th>
                        <th className="border border-orange-200 px-2 py-1">已下架</th>
                        <th className="border border-orange-200 px-2 py-1">exclusively on amazon</th>
                        <th className="border border-orange-200 px-2 py-1">coming soon</th>
                        <th className="border border-orange-200 px-2 py-1">new</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-slate-200 px-2 py-1">USA & Canada</td>
                        <td className="border border-slate-200 px-2 py-1 text-center">☑️</td>
                        <td className="border border-slate-200 px-2 py-1 text-center">☐</td>
                        <td className="border border-slate-200 px-2 py-1 text-center">☐</td>
                        <td className="border border-slate-200 px-2 py-1 text-center">☐</td>
                      </tr>
                      <tr className="bg-slate-50">
                        <td className="border border-slate-200 px-2 py-1">Germany/Austria</td>
                        <td className="border border-slate-200 px-2 py-1 text-center">☐</td>
                        <td className="border border-slate-200 px-2 py-1 text-center">☐</td>
                        <td className="border border-slate-200 px-2 py-1 text-center">☐</td>
                        <td className="border border-slate-200 px-2 py-1 text-center">☑️</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <CheckItem id="6-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span>再次於</span>
                  <ExternalLinkButton href="http://plustek.com.tw/spec-center/global/program/spec-center.php">
                    Spec Center
                  </ExternalLinkButton>
                  <span><strong>確認 Filter 內容</strong></span>
                </div>
              </CheckItem>

              <CheckItem id="6-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <Award className="w-4 h-4 text-purple-500" />
                  <span>於</span>
                  <ExternalLinkButton href="https://www.plusteksystem.com/offical/icons.php">
                    Feature Icon
                  </ExternalLinkButton>
                  <span>勾選適合項目</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  • 勾選<strong>不超過 5 個</strong>適合的 Feature Icon<br/>
                  • 如有相關 Certification Icon 也請一併勾選
                </div>
              </CheckItem>

              <CheckItem id="6-4">
                <strong>通知 MIS Carlos 協助同步後台</strong>
                <div className="text-xs text-slate-500 mt-1">後台同步後，前台才會顯示此機種</div>
              </CheckItem>
              
              <CheckItem id="6-5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span>至</span>
                  <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BMARKETING-CREATIVE-PRIORITIES%7D">
                    Marketing Creative Priorities.xlsx
                  </ExternalLinkButton>
                  <span>更新狀態為「等待同步」</span>
                </div>
              </CheckItem>
              
              <InfoBox type="info">
                Spec Center 同步後，Spec 頁和 Support 頁才會生效顯示
              </InfoBox>

              <CheckItem id="6-6">
                <strong>確認前台顯示正常</strong>
                <div className="text-xs text-slate-500 mt-1">Feature / Spec / Support 三頁都要檢查</div>
              </CheckItem>
              <CheckItem id="6-7">確認後台資料正確</CheckItem>
            </StepCard>
          ) : (
            <StepCard step={6} title="上線 & 後台同步" icon={Rocket} color="bg-purple-500" optional>
              <div className="bg-slate-100 rounded-lg p-3 text-sm text-slate-600 mb-3">
                修改現有網頁時，以下步驟視情況需要執行
              </div>
              
              <CheckItem id="6m-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span>至</span>
                  <ExternalLinkButton href="http://plustek.com.tw/spec-center/global/program/spec-center.php">
                    Spec Center
                  </ExternalLinkButton>
                  <span>確認/更新上架地區設定</span>
                </div>
              </CheckItem>

              <CheckItem id="6m-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span>確認</span>
                  <ExternalLinkButton href="http://plustek.com.tw/spec-center/global/program/spec-center.php">
                    Spec Center
                  </ExternalLinkButton>
                  <span>Filter 內容（如有更新）</span>
                </div>
              </CheckItem>

              <CheckItem id="6m-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span>確認</span>
                  <ExternalLinkButton href="https://www.plusteksystem.com/offical/icons.php">
                    Feature Icon
                  </ExternalLinkButton>
                  <span>設定（如有更新）</span>
                </div>
              </CheckItem>

              <CheckItem id="6m-4">
                通知 MIS Carlos 協助同步後台（如有需要）
              </CheckItem>
              
              <CheckItem id="6m-5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span>至</span>
                  <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BMARKETING-CREATIVE-PRIORITIES%7D">
                    Marketing Creative Priorities.xlsx
                  </ExternalLinkButton>
                  <span>更新狀態</span>
                </div>
              </CheckItem>

              <CheckItem id="6m-6">
                <strong>確認前台修改內容顯示正常</strong>
              </CheckItem>
            </StepCard>
          )}

          {/* STEP 7: 結案 */}
          <StepCard step={7} title="結案" icon={CheckCircle2} color="bg-teal-500">
            {activeTab === 'new' && (
              <>
                <CheckItem id="7-1">
                  <strong>通知 Marketing Team 主管</strong>
                </CheckItem>
                <CheckItem id="7-2">
                  <strong>發信詢問相關業務，確認上架</strong>
                  <div className="text-xs text-slate-500 mt-1">確保業務端已知悉新產品上線</div>
                </CheckItem>
              </>
            )}
            {activeTab === 'modify' && (
              <CheckItem id="7m-1">
                <strong>通知 Marketing Team 主管</strong>
              </CheckItem>
            )}
            <CheckItem id={activeTab === 'new' ? "7-3" : "7m-2"}>
              <strong>程式申請單按「OK」</strong>
              <div className="text-xs text-slate-500 mt-1">確認一切正常運作後才可按 OK</div>
            </CheckItem>
            <CheckItem id={activeTab === 'new' ? "7-4" : "7m-3"}>
              <div className="flex items-center gap-2 flex-wrap">
                <ExternalLinkButton href="https://plustektw.sharepoint.com/:x:/r/sites/msteams_0b9444/_layouts/15/Doc.aspx?sourcedoc=%7BMARKETING-CREATIVE-PRIORITIES%7D">
                  Marketing Creative Priorities.xlsx
                </ExternalLinkButton>
                <span>狀態改為<strong>「結案」</strong></span>
              </div>
            </CheckItem>

            <div className="bg-green-50 rounded-lg p-4 mt-3 text-center">
              <div className="text-2xl mb-1">🎉</div>
              <div className="font-medium text-green-700">
                {activeTab === 'new' ? '網頁上架完成！' : '網頁修改完成！'}
              </div>
            </div>
          </StepCard>

        </div>

        {/* Status 追蹤提醒 */}
        <div className="bg-white rounded-xl shadow-sm p-4 mt-6">
          <h3 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <ClipboardList className="w-4 h-4" /> Marketing Creatives 狀態追蹤
          </h3>
          
          <div className="space-y-4">
            {/* Design Status */}
            <div>
              <div className="text-sm font-medium text-pink-700 mb-2 flex items-center gap-2">
                <Palette className="w-4 h-4" /> Design 狀態
              </div>
              <div className="flex flex-wrap gap-2">
                {['已開單', '設計中', '修改中', '製作RWD中', '其他語系製作中', '結案'].map(status => (
                  <span key={status} className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-xs border border-pink-200">
                    {status}
                  </span>
                ))}
              </div>
            </div>

            {/* Coding Status */}
            <div>
              <div className="text-sm font-medium text-green-700 mb-2 flex items-center gap-2">
                <Code className="w-4 h-4" /> Coding 狀態
              </div>
              <div className="flex flex-wrap gap-2">
                {['已發信', '進行中', '修改中', '行銷部處理中', '設計中', '等待同步', '結案'].map(status => (
                  <span key={status} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs border border-green-200">
                    {status}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <InfoBox type="warning">
            <strong>務必即時更新狀態！</strong>確保跨部門協作都在 same page
          </InfoBox>
        </div>

        {/* 相關人員 */}
        <div className="bg-white rounded-xl shadow-sm p-4 mt-4">
          <h3 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <Users className="w-4 h-4" /> 相關聯絡人
          </h3>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium">J</div>
              <div>
                <div className="font-medium text-slate-700">Joanne</div>
                <div className="text-xs text-slate-500">MIS / 網頁工程師</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-medium">C</div>
              <div>
                <div className="font-medium text-slate-700">Carlos</div>
                <div className="text-xs text-slate-500">MIS / 後台同步</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-medium">S</div>
              <div>
                <div className="font-medium text-slate-700">Susan</div>
                <div className="text-xs text-slate-500">審核 / 主管</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-slate-400">
          <p>Plustek Marketing Team Webpage SOP</p>
          <p className="mt-1">Last Updated: 2025</p>
        </div>
      </div>
    </div>
  );
};

export default PlannerSOP;
