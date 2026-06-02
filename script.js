function generateCombinations() {
  const totalScore = Number(document.getElementById("totalScore").value);
  const questionCount = Number(document.getElementById("questionCount").value);
  const scoreText = document.getElementById("scoreList").value;

  const scores = scoreText
    .split(",")
    .map(s => Number(s.trim()))
    .filter(n => !isNaN(n) && n > 0);

  const resultDiv = document.getElementById("result");
  const summaryDiv = document.getElementById("summary");

  resultDiv.innerHTML = "";
  summaryDiv.innerHTML = "";

  if (!totalScore || !questionCount || scores.length === 0) {
    resultDiv.innerHTML = `
      <p class="no-result">
        총점, 문항 수, 사용할 배점을 올바르게 입력해주세요.
      </p>
    `;
    return;
  }

  const results = [];

  function search(index, counts, usedQuestions, usedScore) {
    if (index === scores.length - 1) {
      const remainingQuestions = questionCount - usedQuestions;
      const remainingScore = totalScore - usedScore;
      const score = scores[index];

      if (
        remainingQuestions >= 0 &&
        remainingScore === remainingQuestions * score
      ) {
        results.push([...counts, remainingQuestions]);
      }
      return;
    }

    const score = scores[index];

    for (let count = 0; count <= questionCount - usedQuestions; count++) {
      const newUsedQuestions = usedQuestions + count;
      const newUsedScore = usedScore + count * score;

      if (newUsedScore <= totalScore) {
        search(index + 1, [...counts, count], newUsedQuestions, newUsedScore);
      }
    }
  }

  search(0, [], 0, 0);

  summaryDiv.innerHTML = `
    총점 ${totalScore}점, 
    ${questionCount}문항, 
    배점 ${scores.join(", ")}점 기준으로 
    가능한 조합은 ${results.length}개입니다.
  `;

  if (results.length === 0) {
    resultDiv.innerHTML = `
      <p class="no-result">가능한 조합이 없습니다.</p>
    `;
    return;
  }

  let html = "<table>";
  html += "<thead><tr>";

  scores.forEach(score => {
    html += `<th>${score}점 문항 수</th>`;
  });

  html += "<th>총 문항 수</th>";
  html += "<th>총점</th>";
  html += "</tr></thead>";

  html += "<tbody>";

  results.forEach(row => {
    const totalQuestions = row.reduce((a, b) => a + b, 0);
    const sumScore = row.reduce((sum, count, i) => {
      return sum + count * scores[i];
    }, 0);

    html += "<tr>";

    row.forEach(count => {
      html += `<td>${count}</td>`;
    });

    html += `<td>${totalQuestions}</td>`;
    html += `<td>${sumScore}</td>`;
    html += "</tr>";
  });

  html += "</tbody></table>";

  resultDiv.innerHTML = html;
}