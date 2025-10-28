// 番茄钟应用
class PomodoroTimer {
    constructor() {
        // 时间设置（分钟）
        this.timers = {
            work: 25,
            shortBreak: 5,
            longBreak: 15
        };

        // 当前状态
        this.currentMode = 'work';
        this.timeLeft = this.timers.work * 60; // 转换为秒
        this.totalTime = this.timers.work * 60;
        this.isRunning = false;
        this.timerInterval = null;
        this.pomodoroCount = 0;

        // DOM 元素
        this.timeDisplay = document.getElementById('time');
        this.sessionLabel = document.getElementById('sessionLabel');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.pomodoroCountDisplay = document.getElementById('pomodoroCount');
        this.progressCircle = document.getElementById('progressCircle');
        this.timerDisplayDiv = document.querySelector('.timer-display');
        this.modeButtons = document.querySelectorAll('.mode-btn');

        // 初始化
        this.init();
    }

    init() {
        // 绑定事件
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());

        this.modeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const mode = e.target.dataset.mode;
                this.switchMode(mode);
            });
        });

        // 初始化显示
        this.updateDisplay();
        this.updateProgress();
    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.startBtn.disabled = true;
            this.pauseBtn.disabled = false;
            this.timerDisplayDiv.classList.add('running');

            this.timerInterval = setInterval(() => {
                this.timeLeft--;
                this.updateDisplay();
                this.updateProgress();

                if (this.timeLeft === 0) {
                    this.onTimerComplete();
                }
            }, 1000);
        }
    }

    pause() {
        if (this.isRunning) {
            this.isRunning = false;
            this.startBtn.disabled = false;
            this.pauseBtn.disabled = true;
            this.timerDisplayDiv.classList.remove('running');
            clearInterval(this.timerInterval);
        }
    }

    reset() {
        this.pause();
        this.timeLeft = this.timers[this.currentMode] * 60;
        this.totalTime = this.timeLeft;
        this.updateDisplay();
        this.updateProgress();
    }

    switchMode(mode) {
        if (!this.isRunning) {
            this.currentMode = mode;
            this.timeLeft = this.timers[mode] * 60;
            this.totalTime = this.timeLeft;

            // 更新激活的模式按钮
            this.modeButtons.forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.mode === mode) {
                    btn.classList.add('active');
                }
            });

            // 更新会话标签
            this.updateSessionLabel();
            this.updateDisplay();
            this.updateProgress();
        }
    }

    onTimerComplete() {
        this.pause();

        // 播放提示音（使用 Web Audio API）
        this.playSound();

        // 如果完成的是工作时间，增加番茄数
        if (this.currentMode === 'work') {
            this.pomodoroCount++;
            this.pomodoroCountDisplay.textContent = this.pomodoroCount;

            // 根据番茄数决定下一个模式
            if (this.pomodoroCount % 4 === 0) {
                this.switchMode('longBreak');
            } else {
                this.switchMode('shortBreak');
            }
        } else {
            // 休息结束，切换到工作模式
            this.switchMode('work');
        }

        // 显示通知
        this.showNotification();
    }

    updateDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        this.timeDisplay.textContent =
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    updateProgress() {
        const progress = (this.timeLeft / this.totalTime);
        const circumference = 2 * Math.PI * 140; // 140 是圆的半径
        const offset = circumference * (1 - progress);
        this.progressCircle.style.strokeDashoffset = offset;
    }

    updateSessionLabel() {
        const labels = {
            work: '工作時間',
            shortBreak: '短休息',
            longBreak: '長休息'
        };
        this.sessionLabel.textContent = labels[this.currentMode];
    }

    playSound() {
        // 使用 Web Audio API 创建简单的提示音
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 800;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    }

    showNotification() {
        // 检查浏览器是否支持通知
        if ('Notification' in window) {
            if (Notification.permission === 'granted') {
                this.sendNotification();
            } else if (Notification.permission !== 'denied') {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        this.sendNotification();
                    }
                });
            }
        }
    }

    sendNotification() {
        const messages = {
            work: '工作時間到了！開始專注工作吧！',
            shortBreak: '該休息一下了！',
            longBreak: '好好休息，放鬆一下！'
        };

        new Notification('番茄鐘提醒', {
            body: messages[this.currentMode],
            icon: '🍅'
        });
    }
}

// 初始化番茄钟
document.addEventListener('DOMContentLoaded', () => {
    const pomodoro = new PomodoroTimer();
});
