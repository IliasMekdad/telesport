import type { ArcElement, Plugin } from 'chart.js'

// Petit plugin Chart.js : écrit le nom de chaque pays autour du camembert,
// relié à sa part par un trait (comme sur la maquette)
export const pieLabelsPlugin: Plugin<'pie'> = {
  id: 'pieLabels',
  afterDraw(chart) {
    const { ctx } = chart
    const labels = chart.data.labels ?? []
    const colors = chart.data.datasets[0].backgroundColor as string[]

    // Sur petit écran : traits plus courts et texte plus petit
    const isSmall = chart.width < 500
    const lineLength = isSmall ? 15 : 40
    const fontSize = isSmall ? 11 : 14

    chart.getDatasetMeta(0).data.forEach((element, index) => {
      const arc = element as ArcElement

      // Milieu de la part (angle) et bord du camembert (rayon)
      const angle = (arc.startAngle + arc.endAngle) / 2
      const radius = arc.outerRadius
      const isRight = Math.cos(angle) >= 0

      // 3 points du trait : bord de la part -> un peu plus loin -> à l'horizontale
      const startX = arc.x + Math.cos(angle) * radius
      const startY = arc.y + Math.sin(angle) * radius
      const middleX = arc.x + Math.cos(angle) * (radius + 10)
      const middleY = arc.y + Math.sin(angle) * (radius + 10)
      const endX = middleX + (isRight ? lineLength : -lineLength)

      ctx.save()
      ctx.strokeStyle = colors[index % colors.length]
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(startX, startY)
      ctx.lineTo(middleX, middleY)
      ctx.lineTo(endX, middleY)
      ctx.stroke()

      ctx.fillStyle = '#333333'
      ctx.font = `${fontSize}px "Inter Variable", sans-serif`
      ctx.textAlign = isRight ? 'left' : 'right'
      ctx.textBaseline = 'middle'

      // Position du texte, sans sortir du cadre du graphique
      const text = String(labels[index])
      const textWidth = ctx.measureText(text).width
      const textX = isRight
        ? Math.min(endX + 6, chart.width - textWidth - 2)
        : Math.max(endX - 6, textWidth + 2)
      ctx.fillText(text, textX, middleY)
      ctx.restore()
    })
  },
}
