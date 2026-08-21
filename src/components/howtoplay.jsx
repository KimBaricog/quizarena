import "./style/howto.css";
import Group from "./group.jsx";
import Timer from "./timer.jsx";
import Trophy from "./trophy.jsx";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

function HowToPlay() {
  const steps = [
    {
      number: 1,
      icon: <Group />,
      text: "Two players join the same room",
    },
    {
      number: 2,
      icon: <Timer />,
      text: "Answer each question before time runs out",
    },
    {
      number: 3,
      icon: <Trophy />,
      text: "Win the game by answering questions correctly",
    },
  ];

  return (
    <div className="howto">
      <h2>How to Play</h2>

      <div className="insta">
        {steps.map((step) => (
          <div className="box" key={step.number}>
            <div className="top">
              <span>{step.number}</span>
              {step.icon}
            </div>

            <div className="bottom">
              <p>{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HowToPlay;
