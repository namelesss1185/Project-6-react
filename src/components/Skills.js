import SkillProgress from "./SkillProgress";
import Corousel from "./Corousel";
import skills from "../configs/skills";

function Skills(){

    return (
        <div className="skill_contain">
            <div className="skill_text">
                <h2>Skills</h2>
                <p>You Can See My Skills Here</p>
            </div>
            <div className="skill_corousel">
                <Corousel>
                    {skills.map(
                        skill => (
                            <SkillProgress skill={skill} key={skill.id} />
                        )
                    )}
                </Corousel>
            </div>
        </div>
    )
}

export default Skills;