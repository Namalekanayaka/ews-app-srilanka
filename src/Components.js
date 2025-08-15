// ==============================================================================
// src/Components.js
// Reusable, non-page-specific components.
// ==============================================================================
import React from "react";
import {
  BarChart,
  CloudLightning,
  Megaphone,
  CheckCircle2,
  Info,
} from "lucide-react";

export const Card = ({ title, icon: Icon, content }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-start space-y-3">
    <div className="flex items-center space-x-2 text-blue-600">
      <Icon size={24} />
      <h3 className="text-lg font-bold">{title}</h3>
    </div>
    <p className="text-gray-600 text-lg">{content}</p>
  </div>
);

export const PillarPageContent = ({ title, icon: Icon, content }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg">
    <div className="flex items-center space-x-4 mb-6 text-blue-600">
      <Icon size={36} />
      <h2 className="text-4xl font-extrabold">{title}</h2>
    </div>
    <div className="prose prose-lg max-w-none text-gray-700">
      {content.map((item, index) => (
        <div key={index} className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800">{item.title}</h3>
          <p>{item.description}</p>
          <div className="mt-4 p-4 bg-gray-100 border-l-4 border-blue-500 rounded-lg">
            <h4 className="font-semibold text-gray-800">Key Resources:</h4>
            <ul className="list-disc list-inside mt-2 text-sm text-gray-600">
              {item.resources.map((resource, resIndex) => (
                <li key={resIndex}>
                  <a
                    href={resource.link}
                    className="text-blue-500 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {resource.title}
                  </a>{" "}
                  - {resource.description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </div>
);
