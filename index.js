        function performLogicalOperations() {
            const bool1 = document.getElementById('bool1').value.toLowerCase() === 'true';
            const bool2 = document.getElementById('bool2').value.toLowerCase() === 'true';
            
            const results = {
                'Логическое И': bool1 && bool2,
                'Логическое ИЛИ': bool1 || bool2,
                'Логическое НЕ для первого': !bool1,
                'Импликация (p → q)': !bool1 || bool2,
                'Эквивалентность (p ↔ q)': bool1 === bool2
            };
            
            let output = '<table><tr><th>Операция</th><th>Результат</th></tr>';
            for (const [operation, result] of Object.entries(results)) {
                output += `<tr><td>${operation}</td><td>${result}</td></tr>`;
            }
            output += '</table>';
            
            document.getElementById('logicalResults').innerHTML = output;
        }

        function generateTruthTable() {
            const expression = document.getElementById('logicalExpr').value;
            
            let tableHTML = '<table><tr><th>p</th><th>q</th><th>Результат</th></tr>';
            
            const combinations = [
                { p: false, q: false },
                { p: false, q: true },
                { p: true, q: false },
                { p: true, q: true }
            ];
            
            combinations.forEach(combo => {
                const p = combo.p;
                const q = combo.q;
                
                let expr = expression.replace(/p/g, p).replace(/q/g, q);
                
                try {
                    const result = eval(expr);
                    tableHTML += `<tr><td>${p}</td><td>${q}</td><td>${result}</td></tr>`;
                } catch (e) {
                    tableHTML += `<tr><td>${p}</td><td>${q}</td><td>Ошибка</td></tr>`;
                }
            });
            
            tableHTML += '</table>';
            document.getElementById('truthTable').innerHTML = tableHTML;
        }

        function checkExpression() {
            const expression = document.getElementById('checkExpr').value;
            const resultDiv = document.getElementById('expressionResult');
            
            const combinations = [
                { p: false, q: false },
                { p: false, q: true },
                { p: true, q: false },
                { p: true, q: true }
            ];
            
            let allTrue = true;
            let allFalse = true;
            
            combinations.forEach(combo => {
                const p = combo.p;
                const q = combo.q;
                
                let expr = expression.replace(/p/g, p).replace(/q/g, q);
                
                try {
                    const result = eval(expr);
                    if (result) allFalse = false;
                    else allTrue = false;
                } catch (e) {
                    resultDiv.innerHTML = `<div class="error">Ошибка в выражении: ${e.message}</div>`;
                    return;
                }
            });
            
            if (allTrue) {
                resultDiv.innerHTML = `<div class="success">Выражение является тавтологией (всегда истинно)</div>`;
            } else if (allFalse) {
                resultDiv.innerHTML = `<div class="error">Выражение является противоречием (всегда ложно)</div>`;
            } else {
                resultDiv.innerHTML = `<div class="result">Выражение является выполнимым</div>`;
            }
        }

        let generatedArray = [];
        
        function generateArray() {
            const size = 20;
            generatedArray = Array.from({length: size}, () => Math.floor(Math.random() * 100));
            generatedArray.sort((a, b) => a - b);
            document.getElementById('arrayDisplay').innerHTML = `Массив: [${generatedArray.join(', ')}]`;
            document.getElementById('searchResult').innerHTML = '';
        }
        
        function performBinarySearch() {
            const value = parseInt(document.getElementById('searchValue').value);
            const resultDiv = document.getElementById('searchResult');
            
            if (isNaN(value)) {
                resultDiv.innerHTML = '<div class="error">Введите число для поиска</div>';
                return;
            }
            
            if (generatedArray.length === 0) {
                resultDiv.innerHTML = '<div class="error">Сначала сгенерируйте массив</div>';
                return;
            }
            
            let left = 0;
            let right = generatedArray.length - 1;
            let found = false;
            let iterations = 0;
            
            while (left <= right) {
                iterations++;
                const mid = Math.floor((left + right) / 2);
                
                if (generatedArray[mid] === value) {
                    found = true;
                    break;
                } else if (generatedArray[mid] < value) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
            
            const standardSearch = generatedArray.indexOf(value);
            
            if (found) {
                resultDiv.innerHTML = `<div class="success">
                    Значение ${value} найдено в массиве.<br>
                    Бинарный поиск выполнен за ${iterations} итераций.<br>
                    Стандартный поиск (indexOf) вернул индекс: ${standardSearch}.
                </div>`;
            } else {
                resultDiv.innerHTML = `<div class="error">
                    Значение ${value} не найдено в массиве.<br>
                    Бинарный поиск выполнен за ${iterations} итераций.<br>
                    Стандартный поиск (indexOf) вернул индекс: ${standardSearch}.
                </div>`;
            }
        }

        function searchSubstring() {
            const text = document.getElementById('textInput').value;
            const pattern = document.getElementById('patternInput').value;
            const caseSensitive = document.getElementById('caseSensitive').checked;
            const resultDiv = document.getElementById('substringResult');
            
            if (!text || !pattern) {
                resultDiv.innerHTML = '<div class="error">Введите текст и подстроку для поиска</div>';
                return;
            }
            
            function boyerMooreSearch(text, pattern, caseSensitive) {
                if (!caseSensitive) {
                    text = text.toLowerCase();
                    pattern = pattern.toLowerCase();
                }
                
                const n = text.length;
                const m = pattern.length;
                
                if (m === 0) return [];
                
                const badCharTable = {};
                for (let i = 0; i < m - 1; i++) {
                    badCharTable[pattern[i]] = m - 1 - i;
                }
                
                const positions = [];
                let i = 0;
                
                while (i <= n - m) {
                    let j = m - 1;
                    
                    while (j >= 0 && pattern[j] === text[i + j]) {
                        j--;
                    }
                    
                    if (j < 0) {
                        positions.push(i);
                        i += m;
                    } else {
                        const shift = badCharTable[text[i + j]] || m;
                        i += shift;
                    }
                }
                
                return positions;
            }
            
            const positions = boyerMooreSearch(text, pattern, caseSensitive);
            
            if (positions.length > 0) {
                let highlightedText = text;
                let offset = 0;
                
                positions.forEach(pos => {
                    const before = highlightedText.substring(0, pos + offset);
                    const match = highlightedText.substring(pos + offset, pos + offset + pattern.length);
                    const after = highlightedText.substring(pos + offset + pattern.length);
                    
                    highlightedText = before + '<mark>' + match + '</mark>' + after;
                    offset += 13;
                });
                
                resultDiv.innerHTML = `<div class="success">
                    Подстрока "${pattern}" найдена в позициях: [${positions.join(', ')}]<br>
                    Текст с выделенными совпадениями:<br>${highlightedText}
                </div>`;
            } else {
                resultDiv.innerHTML = `<div class="error">Подстрока "${pattern}" не найдена в тексте</div>`;
            }
        }

        let sudokuGrid = Array(9).fill().map(() => Array(9).fill(0));
        
        function initializeSudoku() {
            const container = document.getElementById('sudokuContainer');
            container.innerHTML = '';
            
            for (let i = 0; i < 9; i++) {
                const row = document.createElement('div');
                row.className = 'sudoku-row';
                
                for (let j = 0; j < 9; j++) {
                    const cell = document.createElement('input');
                    cell.type = 'text';
                    cell.className = 'sudoku-cell';
                    cell.maxLength = 1;
                    cell.dataset.row = i;
                    cell.dataset.col = j;
                    cell.value = sudokuGrid[i][j] === 0 ? '' : sudokuGrid[i][j];
                    
                    cell.addEventListener('input', function() {
                        const value = this.value;
                        if (value === '' || (value >= '1' && value <= '9')) {
                            sudokuGrid[i][j] = value === '' ? 0 : parseInt(value);
                        } else {
                            this.value = '';
                            sudokuGrid[i][j] = 0;
                        }
                    });
                    
                    row.appendChild(cell);
                }
                
                container.appendChild(row);
            }
        }
        
        function solveSudoku() {
            const resultDiv = document.getElementById('sudokuResult');
            
            if (solveSudokuHelper(sudokuGrid)) {
                resultDiv.innerHTML = '<div class="success">Судоку решено!</div>';
                initializeSudoku();
            } else {
                resultDiv.innerHTML = '<div class="error">Решение не найдено. Проверьте начальные значения.</div>';
            }
        }
        
        function solveSudokuHelper(grid) {
            for (let row = 0; row < 9; row++) {
                for (let col = 0; col < 9; col++) {
                    if (grid[row][col] === 0) {
                        for (let num = 1; num <= 9; num++) {
                            if (isValid(grid, row, col, num)) {
                                grid[row][col] = num;
                                
                                if (solveSudokuHelper(grid)) {
                                    return true;
                                }
                                
                                grid[row][col] = 0;
                            }
                        }
                        return false;
                    }
                }
            }
            return true;
        }
        
        function isValid(grid, row, col, num) {
            for (let x = 0; x < 9; x++) {
                if (grid[row][x] === num) return false;
            }
            
            for (let x = 0; x < 9; x++) {
                if (grid[x][col] === num) return false;
            }
            
            const startRow = row - row % 3;
            const startCol = col - col % 3;
            
            for (let i = 0; i < 3; i++) {
                for (let j = 0; j < 3; j++) {
                    if (grid[i + startRow][j + startCol] === num) return false;
                }
            }
            
            return true;
        }
        
        function clearSudoku() {
            sudokuGrid = Array(9).fill().map(() => Array(9).fill(0));
            initializeSudoku();
            document.getElementById('sudokuResult').innerHTML = '';
        }
        
        window.onload = function() {
            initializeSudoku();
        };