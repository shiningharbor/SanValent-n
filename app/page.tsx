"use client";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [accepted, setAccepted] = useState(false);

  // ❤️ Corazones flotando
  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement("div");
      heart.className = "floating-heart";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = Math.random() * 3 + 3 + "s";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 6000);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // 🎉 Confeti REALISTA
const launchConfetti = (amount = 180) => {
  for (let i = 0; i < amount; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";

    const size = Math.random() * 8 + 6;
    const left = Math.random() * 100;
    const duration = Math.random() * 3 + 3; // 3–6s
    const delay = Math.random() * 2;
    const rotate = Math.random() * 720;
    const drift = Math.random() * 100 - 50; // movimiento lateral distinto

    confetti.style.width = `${size}px`;
    confetti.style.height = `${size * 0.6}px`;
    confetti.style.left = `${left}vw`;
    confetti.style.setProperty("--drift", `${drift}px`);
    confetti.style.backgroundColor =
      ["#ff4e50", "#f9d423", "#a18cd1", "#fbc2eb", "#ffffff"][
        Math.floor(Math.random() * 5)
      ];

    confetti.style.animationDuration = `${duration}s`;
    confetti.style.animationDelay = `${delay}s`;
    confetti.style.transform = `rotate(${rotate}deg)`;

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, (duration + delay) * 1000);
  }
};


  const handleYes = () => {
    setAccepted(true);
    launchConfetti(220); // puedes cambiar la cantidad aquí
  };

  // 💔 Mover botón dentro del card
  const moveButton = () => {
    if (accepted) return;

    const button = noButtonRef.current;
    const card = cardRef.current;
    if (!button || !card) return;

    const buttonWidth = button.offsetWidth;
    const buttonHeight = button.offsetHeight;

    const maxX = card.clientWidth - buttonWidth - 20;
    const maxY = card.clientHeight - buttonHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    button.style.position = "absolute";
    button.style.left = `${randomX}px`;
    button.style.top = `${randomY}px`;
  };

  return (
    <main className="container">
      <div className="card" ref={cardRef}>
        <h1>
          {accepted
            ? "Sabía que dirías que sí Mi Leoncita💖"
            : "¿Quieres ser mi San Valentín, Bronquitas? 💖"}
        </h1>

        <img
          src={
            accepted
              ? "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZHVzM2NqNXpxOWoyZjJ1ODM1Z3RmNG5zeDFtNmlkcnlucDV3NGVibiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/NWDM3GKpoU4zFnCZCv/giphy.gif"
              : "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExOXJkd2hrbTh1bG44bThnNmdzaTJ3c3d1bXJleDllZ2VzM3pucmIxeSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/K64TYvCquNClUtF0dK/giphy.gif"
          }
          alt="Cute gif"
          className="gif"
        />

        <div className={`buttons ${accepted ? "hidden-buttons" : ""}`}>
          <button className="yes" onClick={handleYes}>
            Sí 💘
          </button>

          <button
            ref={noButtonRef}
            className="no"
            onMouseEnter={moveButton}
            onClick={moveButton}
          >
            No 💔
          </button>
        </div>
      </div>

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        body {
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #ff9a9e, #fad0c4, #fbc2eb, #a18cd1);
          background-size: 400% 400%;
          animation: gradientMove 12s ease infinite;
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .container {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .card {
          position: relative;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(20px);
          padding: 60px 40px;
          border-radius: 40px;
          text-align: center;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.2);
          max-width: 500px;
          width: 90%;
          overflow: hidden;
        }

        h1 {
          font-size: 2rem;
          color: white;
          margin-bottom: 25px;
        }

        .gif {
          width: 220px;
          border-radius: 25px;
          display: block;
          margin: 0 auto 25px auto;
        }

        .buttons {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 10px;
          min-height: 60px;
        }

        .hidden-buttons {
          opacity: 0;
          pointer-events: none;
        }

        button {
          padding: 14px 35px;
          border-radius: 50px;
          border: none;
          font-size: 1rem;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .yes {
          background: linear-gradient(45deg, #ff4e50, #f9d423);
          color: white;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }

        .yes:hover {
          transform: scale(1.1);
        }

        .no {
          background: white;
          color: #ff4e50;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }

        /* ❤️ Corazones */
        .floating-heart {
          position: fixed;
          bottom: -20px;
          width: 20px;
          height: 20px;
          background: red;
          transform: rotate(45deg);
          animation: floatUp linear forwards;
          opacity: 0.7;
        }

        .floating-heart::before,
        .floating-heart::after {
          content: "";
          position: absolute;
          width: 20px;
          height: 20px;
          background: red;
          border-radius: 50%;
        }

        .floating-heart::before { top: -10px; left: 0; }
        .floating-heart::after { left: -10px; top: 0; }

        @keyframes floatUp {
          from { transform: translateY(0) rotate(45deg); opacity: 0.7; }
          to { transform: translateY(-110vh) rotate(45deg); opacity: 0; }
        }

        /* 🎉 Confeti REALISTA */
        .confetti {
          position: fixed;
          top: -10px;
          opacity: 0.9;
          border-radius: 3px;
          animation: fall linear forwards;
        }

        @keyframes fall {
          0% {
            transform: translateY(0) rotate(0deg) translateX(0);
            opacity: 1;
          }
          25% {
            transform: translateY(25vh) rotate(90deg) translateX(-20px);
          }
          50% {
            transform: translateY(50vh) rotate(180deg) translateX(20px);
          }
          75% {
            transform: translateY(75vh) rotate(270deg) translateX(-15px);
          }
          100% {
            transform: translateY(110vh) rotate(360deg) translateX(10px);
            opacity: 0;
          }
        }
      `}</style>
    </main>
  );
}
