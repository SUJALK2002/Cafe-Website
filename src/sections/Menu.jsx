import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode } from 'lucide-react';
import { MENU_GROUPS } from '../config/cafeData';
import SectionHeading from '../components/SectionHeading';
import TableQRModal from '../components/TableQRModal';

function EggIndicator({ isDark }) {
  return (
    <span
      title="Contains egg"
      aria-label="Contains egg"
      className={`ml-2 inline-flex h-3 w-3 shrink-0 items-center justify-center border ${
        isDark ? 'border-[#C58B36]' : 'border-[#A65332]'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isDark ? 'bg-[#C58B36]' : 'bg-[#A65332]'
        }`}
      />
    </span>
  );
}

function MenuCategoryBlock({ category, isDark }) {
  return (
    <div className="space-y-4">
      <div
        className={`flex items-center justify-between border-b pb-3 ${
          isDark ? 'border-[#E9D8C3]/20' : 'border-[#2B1B16]/15'
        }`}
      >
        <h3
          className={`flex items-center text-[11px] font-semibold uppercase tracking-[0.26em] sm:text-xs ${
            isDark ? 'text-[#C58B36]' : 'text-[#A65332]'
          }`}
        >
          <span>{category.title}</span>
          {category.eggCategory && <EggIndicator isDark={isDark} />}
        </h3>
        <span
          className={`font-serif-editorial text-sm italic ${
            isDark ? 'text-[#E9D8C3]/55' : 'text-[#2B1B16]/45'
          }`}
        >
          {category.items.length}
        </span>
      </div>

      <ul className="space-y-2.5">
        {category.items.map((item) => (
          <li
            key={`${category.title}-${item.name}`}
            className={`group flex items-baseline justify-between gap-3 py-1 transition-colors ${
              isDark
                ? 'border-b border-[#E9D8C3]/8 last:border-b-0'
                : 'border-b border-[#2B1B16]/8 last:border-b-0'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center">
                <span
                  className={`text-[13.5px] font-normal leading-snug sm:text-[14.5px] ${
                    isDark ? 'text-[#F8F3EA]/92' : 'text-[#2B1B16]'
                  }`}
                >
                  {item.name}
                </span>
                {item.egg && !category.eggCategory && (
                  <EggIndicator isDark={isDark} />
                )}
              </div>
              {item.note && (
                <p
                  className={`mt-0.5 text-[11px] italic ${
                    isDark ? 'text-[#E9D8C3]/60' : 'text-[#667052]'
                  }`}
                >
                  ({item.note})
                </p>
              )}
            </div>

            <span
              className={`hidden flex-1 border-b border-dotted sm:block ${
                isDark ? 'border-[#E9D8C3]/18' : 'border-[#2B1B16]/18'
              }`}
              aria-hidden="true"
            />

            <span
              className={`shrink-0 font-sans-clean text-[13px] font-semibold tabular-nums tracking-wide sm:text-[14px] ${
                isDark ? 'text-[#E9D8C3]' : 'text-[#2B1B16]'
              }`}
            >
              ₹{item.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState('all');
  const [qrOpen, setQrOpen] = useState(false);

  const tabs = [
    { id: 'all', label: 'Full Menu' },
    ...MENU_GROUPS.map((g) => ({ id: g.id, label: g.label })),
  ];

  const visibleGroups =
    activeTab === 'all'
      ? MENU_GROUPS
      : MENU_GROUPS.filter((g) => g.id === activeTab);

  return (
    <section
      id="menu"
      className="grain-overlay relative scroll-mt-16 overflow-hidden bg-[#F8F3EA] py-16 sm:scroll-mt-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#2B1B16]/12 pb-10 md:flex-row md:items-end">
          <SectionHeading
            label="The Miora Menu"
            lines={['SIP, SHARE', '& SAVOUR.']}
            subtitle="Everything poured and plated fresh at MIORA CAFE. Prices listed in INR."
          />

          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#2B1B16]/65">
            <span className="inline-flex h-3 w-3 items-center justify-center border border-[#A65332]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A65332]" />
            </span>
            <span>Contains Egg</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-3"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] transition-all duration-300 cursor-pointer sm:px-5 sm:text-[11px] ${
                  isActive
                    ? 'border-[#2B1B16] bg-[#2B1B16] text-[#F8F3EA]'
                    : 'border-[#2B1B16]/20 bg-transparent text-[#2B1B16]/75 hover:border-[#A65332] hover:text-[#A65332]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Text-Only Editorial Menu Spreads */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8"
          >
            {visibleGroups.map((group) => {
              const isDark = group.theme === 'dark';
              const isSingleView = visibleGroups.length === 1;

              return (
                <article
                  key={group.id}
                  className={`border p-6 sm:p-9 lg:p-11 ${
                    isSingleView ? 'lg:col-span-2' : ''
                  } ${
                    isDark
                      ? 'border-[#2B1B16] bg-[#2B1B16] text-[#F8F3EA]'
                      : 'border-[#2B1B16]/12 bg-[#E9D8C3]/45 text-[#2B1B16]'
                  }`}
                >
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <div>
                      <p
                        className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${
                          isDark ? 'text-[#C58B36]' : 'text-[#667052]'
                        }`}
                      >
                        Miora Cafe
                      </p>
                      <h2
                        className={`mt-1 font-serif-editorial text-3xl font-medium tracking-wide sm:text-4xl ${
                          isDark ? 'text-[#F8F3EA]' : 'text-[#2B1B16]'
                        }`}
                      >
                        {group.label}
                      </h2>
                    </div>
                    <span
                      className={`h-px w-12 ${
                        isDark ? 'bg-[#C58B36]/60' : 'bg-[#A65332]/50'
                      }`}
                    />
                  </div>

                  <div
                    className={`grid gap-10 ${
                      isSingleView ? 'md:grid-cols-2 md:gap-x-12 md:gap-y-10' : ''
                    }`}
                  >
                    {group.categories.map((category) => (
                      <MenuCategoryBlock
                        key={category.title}
                        category={category}
                        isDark={isDark}
                      />
                    ))}
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Minimal Editorial Footnote + Table QR Button */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#2B1B16]/55">
            All prices are as listed on the printed cafe menu · Subject to applicable taxes
          </p>
          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="inline-flex min-h-[42px] items-center gap-2 border border-[#2B1B16]/25 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#2B1B16] transition-colors hover:border-[#A65332] hover:bg-[#A65332] hover:text-[#F8F3EA] cursor-pointer"
          >
            <QrCode className="h-3.5 w-3.5" />
            Table Menu QR Card
          </button>
        </div>
      </div>

      <TableQRModal isOpen={qrOpen} onClose={() => setQrOpen(false)} />
    </section>
  );
}
