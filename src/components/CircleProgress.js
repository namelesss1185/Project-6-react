


const CircleProgress = ({ percentage }) => {

    return (
        <div className="corousel_circle">
            <svg width="250" height="250" viewBox="0 0 200 200" className="couro_c">
                <circle
                    cx="100"
                    cy="100"
                    r="90"
                    stroke="#e6e5e5"
                    strokeWidth="15"
                    fill="none"
                />
                <circle
                    cx="100"
                    cy="100"
                    r="90"
                    stroke="#2f40c1"
                    strokeWidth="15"
                    fill="none"
                    strokeDasharray={2 * Math.PI * 90}
                    strokeDashoffset={
                        2 * Math.PI * 90 * (1 - percentage / 100)
                    }
                    strokeLinecap="round"
                    transform="rotate(-90 100 100)"
                />
            </svg>
            <div className="inner_circle">
                <h2>{percentage}%</h2>
            </div>
        </div>
    );
};

export default CircleProgress;