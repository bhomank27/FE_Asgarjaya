
import React from 'react';
import { MOCK_ORG_STRUCTURE } from '@/utils/constants';

const OrgChart: React.FC = () => {
  const chairman = MOCK_ORG_STRUCTURE.find(m => m.level === 0);
  const tier1 = MOCK_ORG_STRUCTURE.filter(m => m.level === 1);
  const tier2 = MOCK_ORG_STRUCTURE.filter(m => m.level === 2);

  return (
    <section id="structure" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-asgar-primary mb-4">Struktur Organisasi</h2>
          <div className="w-20 h-1.5 bg-asgar-accent mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col items-center space-y-12">
          {/* Level 0 */}
          {chairman && (
            <div className="flex flex-col items-center">
              <div className="bg-asgar-accent/20 p-1 rounded-2xl shadow-xl border-2 border-asgar-accent transform hover:scale-105 transition-all">
                <div className="bg-white p-4 rounded-xl text-center w-64">
                  <img src={chairman.photo} alt={chairman.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-asgar-primary shadow-md" />
                  <h3 className="font-bold text-lg text-asgar-carbon">{chairman.name}</h3>
                  <p className="text-asgar-primary text-sm font-medium">{chairman.position}</p>
                </div>
              </div>
              <div className="w-px h-12 bg-asgar-light mt-0"></div>
            </div>
          )}

          {/* Level 1 */}
          <div className="relative w-full flex justify-center items-start">
             <div className="absolute top-0 left-1/4 right-1/4 h-px bg-asgar-light"></div>
             <div className="flex space-x-12 md:space-x-24">
                {tier1.map((member) => (
                  <div key={member.id} className="flex flex-col items-center">
                    <div className="w-px h-6 bg-asgar-light"></div>
                    <div className="bg-white p-4 rounded-xl shadow-lg border border-asgar-light text-center w-56 hover:border-asgar-primary transition">
                      <img src={member.photo} alt={member.name} className="w-20 h-20 rounded-full mx-auto mb-3 object-cover border-2 border-asgar-accent" />
                      <h3 className="font-bold text-asgar-carbon">{member.name}</h3>
                      <p className="text-asgar-primary text-xs">{member.position}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>

          {/* Level 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
            {tier2.map((member) => (
              <div key={member.id} className="flex items-center space-x-4 bg-asgar-light/10 p-4 rounded-xl border border-dashed border-asgar-light hover:bg-asgar-accent/10 hover:border-asgar-primary transition">
                <img src={member.photo} alt={member.name} className="w-16 h-16 rounded-full object-cover border border-asgar-light" />
                <div>
                  <h3 className="font-bold text-asgar-carbon">{member.name}</h3>
                  <p className="text-asgar-primary text-sm">{member.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrgChart;
