import {
  achievements,
  achievementCategories,
  competitionAwardCount,
} from "@/content/achievements";

const distribution = achievementCategories.map((category) => ({
  ...category,
  count: achievements.filter((item) => item.type === category.value).length,
}));
const shades = ["#e7f4f6", "#a2b8bd", "#83909d", "#777884"];
export function HonorsSummary() {
  const total = achievements.length;
  return (
    <figure className="honors-summary" aria-label="收录成果分布">
      <div className="honors-dial">
        <svg viewBox="0 0 180 180" aria-hidden="true">
          <circle
            cx="90"
            cy="90"
            r="83"
            fill="none"
            stroke="#738086"
            strokeWidth="3"
            strokeDasharray="1 5"
          />
          {distribution.map((category, i) => {
            const start = distribution
              .slice(0, i)
              .reduce((n, v) => n + v.count, 0);
            const part = (100 * category.count) / Math.max(total, 1);
            return (
              category.count > 0 && (
                <circle
                  key={category.value}
                  cx="90"
                  cy="90"
                  r="69"
                  pathLength="100"
                  fill="none"
                  stroke={shades[i]}
                  strokeWidth="12"
                  transform="rotate(-90 90 90)"
                  strokeDasharray={`${Math.max(0.1, part - 1.1)} ${100 - Math.max(0.1, part - 1.1)}`}
                  strokeDashoffset={(-100 * start) / total}
                />
              )
            );
          })}
        </svg>
        <div>
          <strong>{total}</strong>
          <span>条成果记录</span>
        </div>
      </div>
      <figcaption>
        <h2>成果分布</h2>
        <dl>
          {distribution.map((group, i) => (
            <div key={group.value}>
              <dt>
                <i style={{ backgroundColor: shades[i] }} />
                {group.label}
              </dt>
              <dd>{group.count} 条</dd>
            </div>
          ))}
        </dl>
        <p>
          {distribution[0].count} 场竞赛，共获 {competitionAwardCount} 项奖。
        </p>
      </figcaption>
    </figure>
  );
}
