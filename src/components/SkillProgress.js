import CircleProgress from "./CircleProgress";


const SkillProgress = ({ skill }) => {

    return (
        <div className="corousel_item">
            <CircleProgress percentage={skill.percentage} />
            <h2 className="skill_title">{skill.title}</h2>
        </div>
    );
};

export default SkillProgress;