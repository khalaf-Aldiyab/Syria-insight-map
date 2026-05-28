import { useState } from 'react';
import { Mail, Phone, MapPin, ExternalLink, Heart } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

interface Partner {
  id: string;
  name: string;
  type: 'investor' | 'company' | 'organization';
  description: string;
  logo: string;
  location: string;
  contact: string;
  phone: string;
  website: string;
  projects: number;
  investment: string;
}

const PartnersPage = () => {
  const [selectedType, setSelectedType] = useState<'all' | 'investor' | 'company' | 'organization'>('all');
  const [liked, setLiked] = useState<Set<string>>(new Set());

  const partners: Partner[] = [
    {
      id: '1',
      name: 'صندوق الثروة السيادية السوري',
      type: 'investor',
      description: 'صندوق استثماري حكومي يركز على المشاريع الاستراتيجية الكبرى',
      logo: '🏦',
      location: 'دمشق',
      contact: 'info@swf.sy',
      phone: '+963 11 123 4567',
      website: 'www.swf.sy',
      projects: 12,
      investment: '500 مليون دولار',
    },
    {
      id: '2',
      name: 'شركة الاستثمارات العربية الكبرى',
      type: 'company',
      description: 'شركة متعددة الجنسيات متخصصة في الاستثمارات العقارية والزراعية',
      logo: '🏢',
      location: 'الإمارات',
      contact: 'business@arig.ae',
      phone: '+971 4 123 4567',
      website: 'www.arig.ae',
      projects: 8,
      investment: '300 مليون دولار',
    },
    {
      id: '3',
      name: 'منظمة التنمية الدولية',
      type: 'organization',
      description: 'منظمة دولية متخصصة في دعم التنمية الاقتصادية والمجتمعية',
      logo: '🌍',
      location: 'جنيف',
      contact: 'partnerships@ido.org',
      phone: '+41 22 123 4567',
      website: 'www.ido.org',
      projects: 15,
      investment: '200 مليون دولار',
    },
    {
      id: '4',
      name: 'صندوق الاستثمار الآسيوي',
      type: 'investor',
      description: 'صندوق استثماري آسيوي متخصص في مشاريع البنية التحتية',
      logo: '🏗️',
      location: 'سنغافورة',
      contact: 'invest@aiaf.sg',
      phone: '+65 6123 4567',
      website: 'www.aiaf.sg',
      projects: 10,
      investment: '400 مليون دولار',
    },
    {
      id: '5',
      name: 'مجموعة التكنولوجيا المتقدمة',
      type: 'company',
      description: 'متخصصة في تطوير التكنولوجيا والابتكار في القطاع الزراعي',
      logo: '💻',
      location: 'السويد',
      contact: 'sales@atg.se',
      phone: '+46 8 123 4567',
      website: 'www.atg.se',
      projects: 6,
      investment: '150 مليون دولار',
    },
    {
      id: '6',
      name: 'البنك الإسلامي للتنمية',
      type: 'organization',
      description: 'بنك متخصص في تمويل مشاريع التنمية المستدامة والمشاريع الإسلامية',
      logo: '🕌',
      location: 'جدة',
      contact: 'partnerships@isdb.org',
      phone: '+966 2 123 4567',
      website: 'www.isdb.org',
      projects: 20,
      investment: '600 مليون دولار',
    },
  ];

  const filtered = selectedType === 'all' 
    ? partners 
    : partners.filter(p => p.type === selectedType);

  const toggleLike = (id: string) => {
    const newLiked = new Set(liked);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
    }
    setLiked(newLiked);
  };

  const typeLabels = {
    all: 'الكل',
    investor: 'المستثمرون',
    company: 'الشركات',
    organization: 'المنظمات',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-100 to-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl laptop:text-5xl font-bold text-gradient"> الشركاء والمستثمرون</h1>
          <p className="text-gray-400">اكتشف فرصاً للتعاون والاستثمار المشترك مع شركائنا العالميين</p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(Object.entries(typeLabels) as [typeof selectedType, string][]).map(([type, label]) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-lg transition ${
                selectedType === type
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((partner) => (
            <Card key={partner.id} className="bg-slate-800 border-slate-700 overflow-hidden hover:border-blue-500 transition group">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl">{partner.logo}</div>
                  <button
                    onClick={() => toggleLike(partner.id)}
                    className={`p-2 rounded-lg transition ${
                      liked.has(partner.id)
                        ? 'bg-red-600 text-white'
                        : 'bg-slate-700 text-gray-400 hover:text-red-500'
                    }`}
                  >
                    <Heart className="w-5 h-5" fill={liked.has(partner.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Info */}
                <h3 className="text-xl font-bold text-white mb-2">{partner.name}</h3>
                <span className="inline-block px-3 py-1 bg-blue-600 text-blue-100 rounded-full text-xs font-semibold mb-3">
                  {partner.type === 'investor' ? 'مستثمر' : partner.type === 'company' ? 'شركة' : 'منظمة'}
                </span>
                <p className="text-gray-400 text-sm mb-4">{partner.description}</p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-slate-700">
                  <div>
                    <p className="text-2xl font-bold text-green-400">{partner.projects}</p>
                    <p className="text-xs text-gray-400">مشروع نشط</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-blue-400">{partner.investment}</p>
                    <p className="text-xs text-gray-400">استثمارات</p>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-300 text-sm">
                    <MapPin className="w-4 h-4 text-blue-400" />
                    <span>{partner.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300 text-sm">
                    <Mail className="w-4 h-4 text-green-400" />
                    <a href={`mailto:${partner.contact}`} className="hover:text-blue-400">
                      {partner.contact}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300 text-sm">
                    <Phone className="w-4 h-4 text-purple-400" />
                    <a href={`tel:${partner.phone}`} className="hover:text-blue-400">
                      {partner.phone}
                    </a>
                  </div>
                </div>

                {/* Action Buttons */}
                <Button className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700">
                  <ExternalLink className="w-4 h-4" />
                  زيارة الموقع
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-slate-200 to-slate-600 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-2">هل تريد الانضمام إلى شركائنا؟</h2>
          <p className="text-blue-100 mb-4">تواصل معنا للمزيد من المعلومات عن فرص الشراكة والاستثمار</p>
          <Button className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
            أرسل طلب شراكة
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PartnersPage;
