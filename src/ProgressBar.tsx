interface Props {
    value: number;
  }
  
  export default function ProgressBar({ value }: Props) {
    return (
      <div className="progress">
        <div className="bar" style={{ width: `${value}%` }} />
        <span className="progress-label">{value}%</span>
      </div>
    );
  }
  