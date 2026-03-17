
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { MOCK_STATISTICS } from '@/utils/constants';

const StatsSection: React.FC = () => {
  const pieData = [
    { name: 'Aktif', value: MOCK_STATISTICS.active },
    { name: 'Non-Aktif', value: MOCK_STATISTICS.inactive },
  ];

  const barData = [
    { name: 'Pengurus', value: MOCK_STATISTICS.management },
    { name: 'Anggota', value: MOCK_STATISTICS.regular },
  ];

  const BRAND_COLORS = ['#037561', '#A7DDCE'];

  return (
    <section id="stats" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-asgar-primary mb-4">Statistik Organisasi</h2>
          <p className="text-asgar-carbon/60 max-w-2xl mx-auto">Pantauan real-time perkembangan anggota dan struktur pengurusan Asgar Jaya.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-asgar-light">
            <h3 className="text-xl font-bold text-asgar-carbon mb-6 flex items-center">
              <span className="w-3 h-3 bg-asgar-primary rounded-full mr-2"></span>
              Status Keanggotaan
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={BRAND_COLORS[index % BRAND_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-asgar-carbon/40 italic">Total: {MOCK_STATISTICS.active + MOCK_STATISTICS.inactive} Anggota Terdaftar</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-asgar-light">
            <h3 className="text-xl font-bold text-asgar-carbon mb-6 flex items-center">
              <span className="w-3 h-3 bg-asgar-accent rounded-full mr-2"></span>
              Komposisi Peran
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip cursor={{ fill: '#F1F5F9' }} />
                  <Bar dataKey="value" fill="#037561" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-asgar-carbon/40 italic">Rasio Pengurus:Anggota ~ 1:20</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
