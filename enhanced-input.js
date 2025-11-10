// ===================================================================
// 年月日入力の拡張機能
// Enhanced Date Input System
// ===================================================================

document.addEventListener('DOMContentLoaded', function() {
    // 基本的な選択肢が生成されてから拡張機能を追加
    setTimeout(function() {
        // セレクトボックスの拡張
        enhanceSelectBoxes();
        
        // 月選択時の日付調整
        setupDateValidation();
    }, 200); // script.jsの実行完了を待つ
});

// セレクトボックスの数値入力対応
function enhanceSelectBoxes() {
    const yearSelect = document.getElementById('birth-year');
    const monthSelect = document.getElementById('birth-month');
    const daySelect = document.getElementById('birth-day');
    
    // 年選択の拡張
    if (yearSelect) {
        // キーボード入力用の仮想入力フィールド
        let yearBuffer = '';
        let yearTimeout;
        
        yearSelect.addEventListener('keydown', function(e) {
            // 数字キーの処理
            if (e.key >= '0' && e.key <= '9') {
                e.preventDefault();
                yearBuffer += e.key;
                
                // 入力値の表示
                showInputHint(yearSelect, yearBuffer);
                
                // タイムアウトをリセット
                clearTimeout(yearTimeout);
                yearTimeout = setTimeout(() => {
                    const year = parseInt(yearBuffer);
                    if (year >= 1945 && year <= 2033) {
                        yearSelect.value = year;
                        // 変更イベントを発火
                        yearSelect.dispatchEvent(new Event('change'));
                    }
                    yearBuffer = '';
                    hideInputHint(yearSelect);
                }, 1000);
                
                // 4桁入力されたら即座に設定
                if (yearBuffer.length === 4) {
                    clearTimeout(yearTimeout);
                    const year = parseInt(yearBuffer);
                    if (year >= 1945 && year <= 2033) {
                        yearSelect.value = year;
                        yearSelect.dispatchEvent(new Event('change'));
                    }
                    yearBuffer = '';
                    hideInputHint(yearSelect);
                }
            }
            // Backspaceキー
            else if (e.key === 'Backspace') {
                e.preventDefault();
                yearBuffer = yearBuffer.slice(0, -1);
                if (yearBuffer) {
                    showInputHint(yearSelect, yearBuffer);
                } else {
                    hideInputHint(yearSelect);
                }
            }
            // Escapeキー
            else if (e.key === 'Escape') {
                yearBuffer = '';
                hideInputHint(yearSelect);
            }
        });
        
        // フォーカス時のスタイル
        yearSelect.addEventListener('focus', function() {
            yearBuffer = '';
            this.style.boxShadow = '0 0 0 3px rgba(64, 224, 208, 0.3)';
        });
        
        yearSelect.addEventListener('blur', function() {
            yearBuffer = '';
            hideInputHint(this);
            this.style.boxShadow = '';
        });
    }
    
    // 月選択の拡張
    if (monthSelect) {
        let monthBuffer = '';
        let monthTimeout;
        
        monthSelect.addEventListener('keydown', function(e) {
            if (e.key >= '0' && e.key <= '9') {
                e.preventDefault();
                monthBuffer += e.key;
                
                showInputHint(monthSelect, monthBuffer);
                
                clearTimeout(monthTimeout);
                monthTimeout = setTimeout(() => {
                    const month = parseInt(monthBuffer);
                    if (month >= 1 && month <= 12) {
                        monthSelect.value = month;
                        monthSelect.dispatchEvent(new Event('change'));
                    }
                    monthBuffer = '';
                    hideInputHint(monthSelect);
                }, 800);
                
                // 2桁または有効な月の場合
                if (monthBuffer.length === 2 || (monthBuffer.length === 1 && parseInt(monthBuffer) > 1)) {
                    clearTimeout(monthTimeout);
                    const month = parseInt(monthBuffer);
                    if (month >= 1 && month <= 12) {
                        monthSelect.value = month;
                        monthSelect.dispatchEvent(new Event('change'));
                    }
                    monthBuffer = '';
                    hideInputHint(monthSelect);
                }
            }
            else if (e.key === 'Backspace') {
                e.preventDefault();
                monthBuffer = monthBuffer.slice(0, -1);
                if (monthBuffer) {
                    showInputHint(monthSelect, monthBuffer);
                } else {
                    hideInputHint(monthSelect);
                }
            }
            else if (e.key === 'Escape') {
                monthBuffer = '';
                hideInputHint(monthSelect);
            }
        });
        
        monthSelect.addEventListener('focus', function() {
            monthBuffer = '';
            this.style.boxShadow = '0 0 0 3px rgba(64, 224, 208, 0.3)';
        });
        
        monthSelect.addEventListener('blur', function() {
            monthBuffer = '';
            hideInputHint(this);
            this.style.boxShadow = '';
        });
    }
    
    // 日選択の拡張
    if (daySelect) {
        let dayBuffer = '';
        let dayTimeout;
        
        daySelect.addEventListener('keydown', function(e) {
            if (e.key >= '0' && e.key <= '9') {
                e.preventDefault();
                dayBuffer += e.key;
                
                showInputHint(daySelect, dayBuffer);
                
                clearTimeout(dayTimeout);
                dayTimeout = setTimeout(() => {
                    const day = parseInt(dayBuffer);
                    if (day >= 1 && day <= 31) {
                        daySelect.value = day;
                        daySelect.dispatchEvent(new Event('change'));
                    }
                    dayBuffer = '';
                    hideInputHint(daySelect);
                }, 800);
                
                // 2桁または有効な日の場合
                if (dayBuffer.length === 2 || (dayBuffer.length === 1 && parseInt(dayBuffer) > 3)) {
                    clearTimeout(dayTimeout);
                    const day = parseInt(dayBuffer);
                    if (day >= 1 && day <= 31) {
                        daySelect.value = day;
                        daySelect.dispatchEvent(new Event('change'));
                    }
                    dayBuffer = '';
                    hideInputHint(daySelect);
                }
            }
            else if (e.key === 'Backspace') {
                e.preventDefault();
                dayBuffer = dayBuffer.slice(0, -1);
                if (dayBuffer) {
                    showInputHint(daySelect, dayBuffer);
                } else {
                    hideInputHint(daySelect);
                }
            }
            else if (e.key === 'Escape') {
                dayBuffer = '';
                hideInputHint(daySelect);
            }
        });
        
        daySelect.addEventListener('focus', function() {
            dayBuffer = '';
            this.style.boxShadow = '0 0 0 3px rgba(64, 224, 208, 0.3)';
        });
        
        daySelect.addEventListener('blur', function() {
            dayBuffer = '';
            hideInputHint(this);
            this.style.boxShadow = '';
        });
    }
}

// 入力ヒントの表示
function showInputHint(element, value) {
    // 既存のヒントを削除
    hideInputHint(element);
    
    // ヒント要素を作成
    const hint = document.createElement('div');
    hint.className = 'input-hint';
    hint.textContent = value;
    hint.style.cssText = `
        position: absolute;
        top: -30px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--color-primary-turquoise);
        color: white;
        padding: 4px 12px;
        border-radius: 4px;
        font-size: 14px;
        font-weight: 600;
        white-space: nowrap;
        pointer-events: none;
        z-index: 1000;
        animation: fadeIn 0.2s ease;
    `;
    
    // 親要素にposition: relativeを設定
    element.parentElement.style.position = 'relative';
    element.parentElement.appendChild(hint);
}

// 入力ヒントの非表示
function hideInputHint(element) {
    const hint = element.parentElement.querySelector('.input-hint');
    if (hint) {
        hint.remove();
    }
}

// 月選択による日付の調整
function setupDateValidation() {
    const yearSelect = document.getElementById('birth-year');
    const monthSelect = document.getElementById('birth-month');
    const daySelect = document.getElementById('birth-day');
    
    if (monthSelect && daySelect && yearSelect) {
        // 月が変更されたとき
        monthSelect.addEventListener('change', function() {
            updateDayOptions();
        });
        
        // 年が変更されたとき（うるう年対応）
        yearSelect.addEventListener('change', function() {
            updateDayOptions();
        });
    }
}

// 日の選択肢を更新
function updateDayOptions() {
    const yearSelect = document.getElementById('birth-year');
    const monthSelect = document.getElementById('birth-month');
    const daySelect = document.getElementById('birth-day');
    
    if (!yearSelect.value || !monthSelect.value) return;
    
    const year = parseInt(yearSelect.value);
    const month = parseInt(monthSelect.value);
    const currentDay = daySelect.value;
    
    // 月の最大日数を取得
    const maxDays = getMaxDaysInMonth(year, month);
    
    // 現在の選択肢を保存
    const currentOptions = daySelect.options.length - 1; // "日"を除く
    
    // 選択肢を調整
    if (currentOptions < maxDays) {
        // 選択肢を追加
        for (let i = currentOptions + 1; i <= maxDays; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = i;
            daySelect.appendChild(option);
        }
    } else if (currentOptions > maxDays) {
        // 選択肢を削除
        while (daySelect.options.length > maxDays + 1) {
            daySelect.remove(daySelect.options.length - 1);
        }
    }
    
    // 現在の選択値が範囲外の場合は調整
    if (currentDay && parseInt(currentDay) > maxDays) {
        daySelect.value = maxDays;
    } else if (currentDay) {
        daySelect.value = currentDay;
    }
}

// 月の最大日数を取得
function getMaxDaysInMonth(year, month) {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    
    // うるう年の判定
    if (month === 2) {
        if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
            return 29;
        }
    }
    
    return daysInMonth[month - 1];
}

// アニメーションCSS追加
if (!document.querySelector('#enhanced-input-styles')) {
    const style = document.createElement('style');
    style.id = 'enhanced-input-styles';
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateX(-50%) translateY(-5px); }
            to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        
        .date-select {
            position: relative;
        }
        
        .date-select:focus {
            animation: pulse 0.3s ease;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.02); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
}