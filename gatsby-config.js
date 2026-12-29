module.exports = {
  siteMetadata: {
    title: 'sangkyu.wernicke',
    description: '인간-AI 협업과 트레이딩 AI 에이전트 연구 노트',
    author: 'Sangkyu',
  },
  plugins: [
    {
      resolve: 'smooth-doc',
      options: {
        name: 'sangkyu.wernicke',
        description: '인간-AI 협업과 트레이딩 AI 에이전트 연구 노트',
        siteUrl: 'https://sangkyuwernicke.github.io/',
        author: 'Sangkyu',
        // 사이드바 그룹 순서. 페이지 frontmatter의 section 값과 맞춰야 한다.
        sections: ['논문 노트'],
        githubRepositoryURL:
          'https://github.com/sangkyuwernicke/sangkyuwernicke.github.io',
        githubDefaultBranch: 'main',
      },
    },
  ],
}
