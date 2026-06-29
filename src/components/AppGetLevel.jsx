import React, { useState } from 'react';
import { Button, Progress, Modal, Typography, Card } from 'antd';

const { Title, Text, Paragraph } = Typography;

const questions = [
  
  {
    id: 1,
    question: 'She ___ a teacher.',
    options: ['am', 'is', 'are', 'be'],
    correct: 1,
  },
  {
    id: 2,
    question: '___ is your name?',
    options: ['What', 'Who', 'Where', 'When'],
    correct: 0,
    
  },
  {
    id: 3,
    question: 'I ___ to the park yesterday.',
    options: ['go', 'goes', 'went', 'going'],
    correct: 2,
    
  },
  {
    id: 4,
    question: 'There ___ some milk in the fridge.',
    options: ['is', 'are', 'am', 'be'],
    correct: 0,
  },
  {
    id: 5,
    question: 'They have ___ finished their homework.',
    options: ['yet', 'already', 'still', 'ever'],
    correct: 1,
  },
  {
    id: 6,
    question: 'I don\'t mind ___ early on weekends.',
    options: ['get up', 'getting up', 'to get up', 'got up'],
    correct: 1,
  },
  {
    id: 7,
    question: 'If I ___ you, I would accept the offer.',
    options: ['am', 'was', 'were', 'will be'],
    correct: 2,
  },
  {
    id: 8,
    question: 'The book, ___ I bought yesterday, is fascinating.',
    options: ['who', 'which', 'what', 'whom'],
    correct: 1,
  },
  {
    id: 9,
    question: 'He suggested that she ___ the meeting.',
    options: ['attends', 'attended', 'attend', 'attending'],
    correct: 2,
  },
  {
    id: 10,
    question: 'Hardly ___ the train when it started to rain.',
    options: [
      'had I caught',
      'I had caught',
      'I caught',
      'did I catch',
    ],
    correct: 0,
  },
];

const EnglishTest = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedAnswer = answers[currentQuestion];

  const handleAnswer = (optionIndex) => {
    setAnswers({
      ...answers,
      [currentQuestion]: optionIndex,
    });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinish = () => {
    setIsModalOpen(true);
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsModalOpen(false);
  };

  // Подсчёт результатов
  const correctAnswers = questions.filter(
    (q, index) => answers[index] === q.correct
  ).length;

  const totalQuestions = questions.length;
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  // Определение уровня
  const getLevel = () => {
    if (percentage >= 90)
      return { level: 'C1 — Продвинутый', color: '#52c41a', };
    if (percentage >= 70)
      return { level: 'B1 / B2 — Средний', color: '#1890ff', };
    if (percentage >= 40)
      return { level: 'A1 / A2 — Начальный', color: '#faad14', };
    return { level: 'Ниже A1 — Нужна подготовка', color: '#f5222d',};
  };

  const result = getLevel();
  const progress = Math.round(((currentQuestion + 1) / totalQuestions) * 100);
  const isLastQuestion = currentQuestion === totalQuestions - 1;
  const allAnswered = Object.keys(answers).length === totalQuestions;

  return (
    <>
      <style>{`
        .test-container {
          max-width: 750px;
          margin: 0 auto;
          padding: 100px 20px;
        }

        .question-card {
          margin-bottom: 20px;
          border-radius: 12px;
          box-shadow: 0 2px 16px rgba(0,0,0,0.06);
        }

        .option-item {
          padding: 14px 18px;
          margin-bottom: 10px;
          border: 2px solid #f0f0f0;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.25s;
          display: flex;
          align-items: center;
          user-select: none;
        }

        .option-item:hover {
          border-color: #1890ff;
          background: #fff6f3;
          transform: translateX(4px);
        }

        .option-item.selected {
          border-color: #1890ff;
          background: #fff0eb;
        }

        .option-letter {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #f5f5f5;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 14px;
          font-weight: 700;
          font-size: 14px;
          flex-shrink: 0;
          transition: all 0.25s;
        }

        .option-item.selected .option-letter {
          background: #1890ff;
          color: #fff;
        }

        .option-text {
          font-size: 15px;
          color: #333;
        }

        .question-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 24px;
          gap: 12px;
        }

        .question-counter {
          color: #888;
          font-size: 14px;
          text-align: center;
        }

        .result-circle {
          width: 130px;
          height: 130px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 24px;
          position: relative;
        }

        .result-circle-inner {
          width: 110px;
          height: 110px;
          border-radius: 50%;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 38px;
          font-weight: 800;
        }

        @media (max-width: 480px) {
          .question-nav {
            flex-direction: column;
          }

          .question-nav button {
            width: 100%;
          }

          .question-counter {
            order: -1;
            margin-bottom: 8px;
          }
        }
      `}</style>

      <div className="test-container">
        <Title level={1} style={{ textAlign: 'center', marginBottom: 4, fontFamily: 'Roboto',}}>
          Тест на уровень английского
        </Title>
        <Text
          type="secondary"
          style={{ display: 'block', textAlign: 'center', marginBottom: 24 }}
        >
          Выберите правильный ответ в каждом вопросе
        </Text>

        <Progress
          percent={progress}
          showInfo={false}
          strokeColor="#1890ff"
          trailColor="#f5f5f5"
          style={{ marginBottom: 28 }}
        />

        <Card className="question-card">
          
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20,
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <Text strong style={{ fontSize: 16, fontFamily: 'Roboto',  }}>
              Вопрос {currentQuestion + 1} из {totalQuestions}
            </Text>
            <span
              style={{
                background: '#f0f0f0',
                padding: '4px 12px',
                borderRadius: 20,
                fontSize: 13,
                fontWeight: 600,
                color: '#666',
                fontFamily: 'Roboto', 
              }}
            >
              
            </span>
          </div>

          
          <Text
            strong
            style={{
              fontSize: 17,
              display: 'block',
              marginBottom: 24,
              lineHeight: 1.6,
              fontFamily: 'Roboto', 
            }}
          >
            {questions[currentQuestion].question}
          </Text>

          
          <div>
            {questions[currentQuestion].options.map((option, index) => (
              <div
                key={index}
                className={`option-item ${
                  selectedAnswer === index ? 'selected' : ''
                }`}
                onClick={() => handleAnswer(index)}
              >
                <div className="option-letter">
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="option-text">{option}</span>
              </div>
            ))}
          </div>
        </Card>

        
        <div className="question-nav">
          <Button
            onClick={handlePrev}
            disabled={currentQuestion === 0}
            size="large"
          >
            ← Назад
          </Button>

          <span className="question-counter">
            Отвечено: {Object.keys(answers).length} из {totalQuestions}
          </span>

          {!isLastQuestion ? (
            <Button type="primary" onClick={handleNext} size="large">
              Далее →
            </Button>
          ) : (
            <Button
              type="primary"
              onClick={handleFinish}
              disabled={!allAnswered}
              size="large"
              style={{
                background: allAnswered ? '#52c41a' : undefined,
                borderColor: allAnswered ? '#52c41a' : undefined,
              }}
            >
              Завершить тест
            </Button>
          )}
        </div>

        {!allAnswered && isLastQuestion && (
          <Text
            type="secondary"
            style={{
              display: 'block',
              textAlign: 'center',
              marginTop: 12,
              fontSize: 13,
              fontFamily: 'Roboto', 
            }}
          >
            Ответьте на все вопросы, чтобы завершить тест
          </Text>
        )}
      </div>


      <Modal
        title="Результат тестирования"
        open={isModalOpen}
        onCancel={handleRetry}
        centered
        width={480}
        footer={null}
      >
        <div style={{ textAlign: 'center', padding: '16px 0', fontFamily: 'Roboto',  }}>
          

          <Title level={4} style={{ marginBottom: 8 }}>
            Правильных ответов: {correctAnswers} из {totalQuestions}
          </Title>

          <div
            style={{
              background: result.color + '15',
              padding: '14px 20px',
              borderRadius: 10,
              display: 'inline-block',
              marginTop: 8,
              borderLeft: `4px solid ${result.color}`,
            }}
          >
            <Text strong style={{ fontSize: 16, color: result.color , fontFamily: 'Roboto', }}>
              Ваш уровень: {result.level}
            </Text>
          </div>

          <Paragraph
            style={{
              marginTop: 20,
              color: '#666',
              fontSize: 14,
              lineHeight: 1.7,
              fontFamily: 'Roboto', 
            }}
          >
            {result.description}
          </Paragraph>
        </div>
      </Modal>
    </>
  );
};

export default EnglishTest;