'use client';

import { useState } from 'react';
import { StudentDormitory } from '../types';

interface StudentDormitoryInfoProps {
  dormitoryInfo: StudentDormitory[];
}

const StudentDormitoryInfo = ({ dormitoryInfo }: StudentDormitoryInfoProps) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const handleToggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="px-6 py-4 bg-blue-600">
          <h2 className="text-2xl font-bold text-white">
            Оюутны байрны мэдээлэл
          </h2>
          <p className="text-blue-100 mt-2">
            ШУТИС-ийн оюутны байранд бүртгүүлэх, хүлээн авах үйл ажиллагаа
          </p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {dormitoryInfo.map((section) => (
            <div key={section.section} className="p-6">
              <div 
                className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-3 rounded-lg transition-colors"
                onClick={() => handleToggleSection(section.section)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleToggleSection(section.section);
                  }
                }}
                aria-label={`${section.title} хэсгийг ${expandedSections.has(section.section) ? 'хаах' : 'нээх'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                    {section.section}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {section.title}
                  </h3>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform ${
                    expandedSections.has(section.section) ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>

              {expandedSections.has(section.section) && (
                <div className="mt-4 space-y-4">
                  {/* Үндсэн агуулга */}
                  <div className="space-y-3">
                    {section.content.map((item, index) => (
                      <div key={index} className="text-gray-700 leading-relaxed">
                        {item}
                      </div>
                    ))}
                  </div>

                  {/* Дэд хэсгүүд */}
                  {section.subSections && (
                    <div className="space-y-4">
                      {section.subSections.map((subSection, subIndex) => (
                        <div key={subIndex} className="border-l-4 border-blue-200 pl-4">
                          <h4 className="font-semibold text-gray-800 mb-2">
                            {subSection.title}
                          </h4>
                          <div className="space-y-2">
                            {subSection.content.map((item, itemIndex) => (
                              <div key={itemIndex} className="text-gray-700 leading-relaxed">
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Чухал тэмдэглэл */}
        <div className="bg-yellow-50 border-t border-yellow-200 p-6">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-800 mb-2">
                Чухал тэмдэглэл
              </h4>
              <ul className="text-yellow-700 space-y-1 text-sm">
                <li>• Бүх хугацаа нь 2025 оны хуанлиар тооцогдоно</li>
                <li>• Хүсэлт гаргах, төлбөр төлөх хугацааг яг нарийн дагана уу</li>
                <li>• Хэрэв асуулт байвал байрны эрхлэгчтэй холбогдоно уу</li>
                <li>• Бүрдүүлэх материал бүгд бэлтгэгдсэн байх шаардлагатай</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDormitoryInfo;
