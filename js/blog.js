// Enhance Butterfly's controls before its DOMContentLoaded handlers measure the menu.
(() => {
  const paths = {
    search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
    menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
    moon: '<path d="M21 13A9 9 0 1 1 11 3a7.5 7.5 0 0 0 10 10Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
  }

  function button (title, icon) {
    const control = document.createElement('button')
    control.type = 'button'
    control.className = 'icon-button'
    control.title = title
    control.setAttribute('aria-label', title)
    control.innerHTML = icon.split(' ').map(name =>
      '<svg class="icon-' + name + '" viewBox="0 0 24 24" aria-hidden="true">' + paths[name] + '</svg>'
    ).join('')
    return control
  }

  const nav = document.querySelector('#nav')
  nav.querySelector('.site-icon').alt = 'Boiny 首页'
  const section = location.pathname.split('/')[1]
  for (const link of document.querySelectorAll('.menus_item a')) {
    const active = link.pathname === '/' ? !!document.querySelector('.full_page') : section === link.pathname.split('/')[1]
    if (active) link.setAttribute('aria-current', 'page')
  }

  const menu = nav.querySelector('#toggle-menu')
  menu.replaceChildren(button('打开菜单', 'menu'))
  const search = nav.querySelector('#search-button')
  if (search) {
    const open = button('搜索文章', 'search')
    open.classList.add('search')
    search.replaceChildren(open)
    menu.before(search)
    document.querySelector('#local-search .search-close-button').setAttribute('aria-label', '关闭搜索')
  }

  const darkMode = document.querySelector('#darkmode')
  if (darkMode) {
    const toggle = button('切换深浅色', 'moon sun')
    toggle.addEventListener('click', () => darkMode.click())
    menu.before(toggle)
  }

  const feed = document.querySelector('#recent-posts')
  if (!feed) return
  const toolbar = document.createElement('div')
  toolbar.className = 'post-toolbar'
  const heading = document.createElement('h2')
  heading.textContent = document.querySelector('.full_page') ? '最新文章' : '相关文章'
  const list = button('列表视图', 'list')
  const grid = button('网格视图', 'grid')
  toolbar.append(heading, list, grid)
  feed.prepend(toolbar)

  function display (view) {
    feed.classList.toggle('grid-view', view === 'grid')
    grid.setAttribute('aria-pressed', view === 'grid')
    list.setAttribute('aria-pressed', view !== 'grid')
  }
  display(btf.saveToLocal.get('post-view'))
  for (const [view, control] of [['grid', grid], ['list', list]]) {
    control.addEventListener('click', () => {
      display(view)
      btf.saveToLocal.set('post-view', view, 365)
    })
  }
})()
