import { FC } from 'react'
import {
  HOME_GUIDE_FAQ,
  HOME_GUIDE_H1,
  HOME_GUIDE_SECTIONS,
  HOME_SITE_GUIDES,
} from '../seo/homeGuideContent'

export const HomeSeoSection: FC = () => {
  return (
    <section
      id="home-seo-guide"
      className="home-seo-guide max-w-3xl mx-auto mt-10 pt-8 border-t border-slate-200/80 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 space-y-4"
      aria-labelledby="home-seo-h1"
    >
      <h1
        id="home-seo-h1"
        className="text-xl font-semibold text-slate-900 dark:text-slate-100 scroll-mt-24"
      >
        {HOME_GUIDE_H1}
      </h1>

      {HOME_GUIDE_SECTIONS.map((section) => (
        <div key={section.h2} className="space-y-2">
          <h2 className="text-base font-semibold text-slate-800 dark:text-slate-200">{section.h2}</h2>
          {section.subsections.map((sub, i) => (
            <div key={i} className="space-y-2">
              {sub.h3 ? (
                <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">{sub.h3}</h3>
              ) : null}
              {sub.paragraphs.map((p, j) => (
                <p key={j} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      ))}

      <div className="space-y-2">
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-200">Guides</h2>
        <ul className="list-disc pl-5 space-y-1">
          {HOME_SITE_GUIDES.map((g) => (
            <li key={g.href}>
              <a
                href={g.href}
                className="text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                {g.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-2">
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-200">Frequently asked questions</h2>
        {HOME_GUIDE_FAQ.map((item) => (
          <div key={item.q}>
            <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">{item.q}</h3>
            <p className="leading-relaxed mt-1">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}