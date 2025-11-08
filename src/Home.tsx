interface Props {
    total: number;
    start: () => void;
  }
  
  export default function Home({ total, start }: Props) {
    return (
      <div className="home">
        <div className="card home-card">
          <h1>منصة AIT للامتحانات</h1>
          <p>عدد الأسئلة: {total}</p>
  
          <button className="btn big" onClick={start}>
            ابدأ الامتحان
          </button>
        </div>
      </div>
    );
  }
  