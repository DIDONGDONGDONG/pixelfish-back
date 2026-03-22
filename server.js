const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 模拟数据存储
let players = [];
let scores = [];

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Pixel Fish API is running' });
});

// 玩家相关API
app.get('/api/players', (req, res) => {
  res.json(players);
});

app.post('/api/players', (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Player name is required' });
  }
  const player = {
    id: Date.now().toString(),
    name,
    createdAt: new Date().toISOString()
  };
  players.push(player);
  res.status(201).json(player);
});

// 分数相关API
app.get('/api/scores', (req, res) => {
  const sortedScores = [...scores].sort((a, b) => b.score - a.score);
  res.json(sortedScores);
});

app.post('/api/scores', (req, res) => {
  const { playerId, score } = req.body;
  if (!playerId || score === undefined) {
    return res.status(400).json({ error: 'playerId and score are required' });
  }
  const scoreEntry = {
    id: Date.now().toString(),
    playerId,
    score,
    createdAt: new Date().toISOString()
  };
  scores.push(scoreEntry);
  res.status(201).json(scoreEntry);
});

// 小鱼名字API
app.get('/api/fish-name', (req, res) => {
  const fishNames = ['小金', '泡泡', '闪闪', '尼莫', '波波', '小鱼儿', '金鳞', '银鳞'];
  const randomName = fishNames[Math.floor(Math.random() * fishNames.length)];
  res.json({ name: randomName });
});

// 排行榜API
app.get('/api/leaderboard', (req, res) => {
  const leaderboard = scores
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map(entry => {
      const player = players.find(p => p.id === entry.playerId);
      return {
        playerName: player ? player.name : 'Unknown',
        score: entry.score
      };
    });
  res.json(leaderboard);
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Pixel Fish API server running on port ${PORT}`);
});
