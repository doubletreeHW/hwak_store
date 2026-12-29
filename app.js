// 같은 브라우저에 열린 창끼리 메시지를 주고받는다. 서버가 없고, 아무것도 저장하지 않는다.
const channel = new BroadcastChannel('pair-chat');

const nameInput = document.querySelector('#my-name');
const list = document.querySelector('#message-list');
const form = document.querySelector('#message-form');
const input = document.querySelector('#message-input');

nameInput.value = `손님${100 + Math.floor(Math.random() * 900)}`;

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const message = createMessage(text);
  channel.postMessage(message);
  showMessage(message, true);
  input.value = '';
});

channel.addEventListener('message', (event) => {
  if (event.data.type === 'delete') removeMessage(event.data.id);
  else showMessage(event.data, false);
});

function createMessage(text) {
  return {
    id: `${Date.now()}-${Math.random()}`,
    name: nameInput.value.trim() || '이름없음',
    text,
    time: Date.now(),
  };
}

function showMessage(message, isMine) {
  list.append(createBubble(message, isMine));
  list.scrollTop = list.scrollHeight;
}

function removeMessage(id) {
  document.querySelector(`[data-id="${CSS.escape(id)}"]`)?.remove();
}

function createDeleteButton(id) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'delete-button';
  button.textContent = '삭제';
  button.addEventListener('click', () => {
    removeMessage(id);
    channel.postMessage({ type: 'delete', id });
  });
  return button;
}

function createBubble(message, isMine) {
  const bubble = document.createElement('div');
  bubble.className = isMine ? 'message mine' : 'message';
  bubble.dataset.id = message.id;

  const time = new Date(message.time).toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });
  bubble.append(
    createText('message-name', message.name),
    createText('message-text', message.text),
    createText('message-time', time),
  );
  if (isMine) bubble.append(createDeleteButton(message.id));
  return bubble;
}

function createText(className, text) {
  const element = document.createElement('span');
  element.className = className;
  element.textContent = text;
  return element;
}
