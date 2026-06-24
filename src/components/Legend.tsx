export default function Legend() {
  return (
    <footer className="legend">
      <div className="lg-group"><span className="lg-kamon">木瓜</span><span className="lg-sw" style={{ background: 'var(--oda)' }}></span>織田</div>
      <div className="lg-group"><span className="lg-kamon">三葵</span><span className="lg-sw" style={{ background: 'var(--tokugawa)' }}></span>徳川</div>
      <div className="lg-group"><span className="lg-kamon">武田菱</span><span className="lg-sw" style={{ background: 'var(--takeda)' }}></span>武田</div>
      <div className="lg-group"><span className="lg-sw" style={{ background: 'var(--vermilion)' }}></span>朱 · 点睛</div>
      <div className="lg-group">兵种：鉄砲·槍·弓·騎馬·旗本</div>
      <div className="lg-group"><span className="lg-stars">★★★</span>信長公記</div>
      <div className="lg-group"><span className="lg-stars">★★</span>甲陽軍鑑・甫庵</div>
      <div className="lg-group"><span className="lg-stars">★</span>合戦図屏風</div>
    </footer>
  )
}
