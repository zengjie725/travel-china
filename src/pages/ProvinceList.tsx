import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllProvinces, getProvinceSpotCount, type ProvinceInfo } from '../data/finalData';
import { Search, ArrowLeft, Globe } from 'lucide-react';
import { ProvinceSkeleton } from '../components/Skeleton';
import './ProvinceList.css';

export default function ProvinceList() {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [loading, setLoading] = useState(true);
  const [spotCounts, setSpotCounts] = useState<Record<string, number>>({});

  // 只显示有数据文件的省份
  const PROVINCES_WITH_DATA = ["北京市", "天津市", "河北省", "台湾省", "吉林省", "四川省", "宁夏回族自治区", "安徽省", "山东省", "山西省", "广东省", "广西壮族自治区", "新疆维吾尔自治区", "江苏省"];

  const provinces = getAllProvinces().filter((p: ProvinceInfo) =>
    PROVINCES_WITH_DATA.includes(p.name)
  );
  const totalCities = provinces.reduce((sum, p) => sum + (p.cityCount || 0), 0);

  const filteredProvinces = provinces.filter((p: ProvinceInfo) =>
    p.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  // 懒加载可见省份的景点数量
  useEffect(() => {
    let mounted = true;
    const loadCounts = async () => {
      setLoading(true);
      const counts: Record<string, number> = {};
      const visibleProvinces = filteredProvinces.slice(0, 8);
      await Promise.all(
        visibleProvinces.map(async (province) => {
          try {
            counts[province.name] = await getProvinceSpotCount(province.name);
          } catch {
            counts[province.name] = 0;
          }
        })
      );
      if (mounted) {
        setSpotCounts(counts);
        setLoading(false);
      }
    };
    loadCounts();
    return () => { mounted = false; };
  }, [filteredProvinces]);

  const handleProvinceClick = (provinceName: string) => {
    navigate(`/provinces/${encodeURIComponent(provinceName)}/cities`);
  };

  if (loading) {
    return (
      <div className="province-page-new">
        <div className="page-header">
          <button className="back-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} />
            返回
          </button>
          <div className="header-content">
            <h1>选择省份</h1>
            <p>正在加载省份数据...</p>
          </div>
        </div>
        <ProvinceSkeleton />
      </div>
    );
  }

  return (
    <div className="province-page-new">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
          返回
        </button>
        <div className="header-content">
          <h1>选择省份</h1>
          <p>共 {provinces.length} 个省 · {totalCities} 个城市</p>
        </div>
      </div>

      <div className="stats-banner">
        <div className="stat-item">
          <Globe size={20} />
          <div>
            <span className="stat-value">--</span>
            <span className="stat-label">景点总数</span>
          </div>
        </div>
      </div>

      <div className="search-box-wrapper">
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="搜索省份..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>
      </div>

      <div className="province-grid">
        {filteredProvinces.map((province: ProvinceInfo) => (
          <div
            key={province.id}
            className="province-card"
            onClick={() => handleProvinceClick(province.name)}
          >
            <div className="province-avatar">
              <span>{province.shortName.charAt(0)}</span>
            </div>
            <div className="province-info">
              <h3>{province.name}</h3>
              <p>省会：{province.capital}</p>
              <p>{province.cityCount || 0} 个城市 · {spotCounts[province.name] ?? '--'} 个景点</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
