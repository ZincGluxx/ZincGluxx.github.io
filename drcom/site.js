const preview = document.querySelector('#screen');
const buttons = document.querySelectorAll('[data-screen]');
const descriptions = {
  online: preview.alt,
  network: '网络诊断示例，校内可达，外网请求被网关拦截',
  settings: '设置示例，包含自动登录、自动重连和开机启动选项'
};
for (const button of buttons) {
  button.addEventListener('click', () => {
    const name = button.dataset.screen;
    preview.src = './' + name + '.png';
    preview.alt = descriptions[name];
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
  });
}
