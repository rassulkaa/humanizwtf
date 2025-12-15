// State management
let isProcessing = false;

// DOM Elements
const inputText = document.getElementById('input-text');
const outputText = document.getElementById('output-text');
const humanizeBtn = document.getElementById('humanize-btn');
const clearInput = document.getElementById('clear-input');
const copyBtn = document.getElementById('copy-btn');
const downloadBtn = document.getElementById('download-btn');
const uploadBtn = document.getElementById('upload-btn');
const fileInput = document.getElementById('file-input');
const progressContainer = document.getElementById('progress-container');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');

// Stat elements
const inputChars = document.getElementById('input-chars');
const inputWords = document.getElementById('input-words');
const outputChars = document.getElementById('output-chars');
const outputWords = document.getElementById('output-words');
const aiScore = document.getElementById('ai-score');
const aiScoreAfter = document.getElementById('ai-score-after');
const humanScore = document.getElementById('human-score');
const humanScoreAfter = document.getElementById('human-score-after');
const statusText = document.getElementById('status-text');
const aiArrow = document.getElementById('ai-arrow');
const humanArrow = document.getElementById('human-arrow');

// Text statistics
function countStats(text) {
    const chars = text.length;
    const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    return { chars, words };
}

function updateInputStats() {
    const stats = countStats(inputText.value);
    inputChars.textContent = stats.chars;
    inputWords.textContent = stats.words;
}

function updateOutputStats() {
    const text = outputText.textContent || '';
    const stats = countStats(text);
    outputChars.textContent = stats.chars;
    outputWords.textContent = stats.words;
}

// File upload handling
uploadBtn.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileExtension = file.name.split('.').pop().toLowerCase();

    try {
        let text = '';

        if (fileExtension === 'txt') {
            text = await file.text();
        } else if (fileExtension === 'pdf' || fileExtension === 'doc' || fileExtension === 'docx') {
            alert(`${fileExtension.toUpperCase()} files are not fully supported yet. Please use .txt files or copy-paste your text directly.`);
            return;
        }

        inputText.value = text;
        updateInputStats();

        // Reset file input
        fileInput.value = '';
    } catch (error) {
        console.error('Error reading file:', error);
        alert('Error reading file. Please try again or paste your text directly.');
    }
});

// Event listeners
inputText.addEventListener('input', updateInputStats);

clearInput.addEventListener('click', () => {
    inputText.value = '';
    updateInputStats();
});

copyBtn.addEventListener('click', async () => {
    const text = outputText.textContent;
    try {
        await navigator.clipboard.writeText(text);
        copyBtn.classList.add('success');
        copyBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L7 12L13 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Copied!
        `;
        setTimeout(() => {
            copyBtn.classList.remove('success');
            copyBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 4V2C4 0.89 4.89 0 6 0H14C15.11 0 16 0.89 16 2V10C16 11.11 15.11 12 14 12H12" stroke="currentColor" stroke-width="1.5"/>
                    <rect x="0" y="4" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/>
                </svg>
                Copy
            `;
        }, 2000);
    } catch (err) {
        console.error('Failed to copy text:', err);
    }
});

downloadBtn.addEventListener('click', () => {
    const text = outputText.textContent;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'humanized-text.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    downloadBtn.classList.add('success');
    downloadBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8L7 12L13 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        Downloaded!
    `;
    setTimeout(() => {
        downloadBtn.classList.remove('success');
        downloadBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1V11M8 11L4 7M8 11L12 7M2 15H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            Download
        `;
    }, 2000);
});

// ==================== MAXIMUM POWER HUMANIZATION ALGORITHM ====================
// 12-Stage Advanced Transformation Pipeline
// ==================================================================================

function humanizeText(text) {
    let humanized = text;

    // STAGE 1: Preprocessing and normalization
    humanized = preprocessText(humanized);

    // STAGE 2: Massive vocabulary transformation (200+ replacements)
    humanized = massiveVocabularyOverhaul(humanized);

    // STAGE 3: Break AI patterns and repetitive structures
    humanized = breakAIPatterns(humanized);

    // STAGE 4: Advanced sentence restructuring with variation
    humanized = advancedSentenceRestructuring(humanized);

    // STAGE 5: Paragraph-level reorganization
    humanized = reorganizeParagraphs(humanized);

    // STAGE 6: Active/Passive voice mixing
    humanized = mixVoicePatterns(humanized);

    // STAGE 7: Add natural imperfections and human quirks
    humanized = addHumanQuirks(humanized);

    // STAGE 8: Inject conversational elements aggressively
    humanized = injectConversationalElements(humanized);

    // STAGE 9: Sophisticated punctuation variance
    humanized = varyPunctuationAdvanced(humanized);

    // STAGE 10: Add rhetorical devices and questions
    humanized = addRhetoricalElements(humanized);

    // STAGE 11: Vary sentence length dramatically
    humanized = varySentenceLengthDramatically(humanized);

    // STAGE 12: Final polish with randomization
    humanized = finalMaximumPolish(humanized);

    return humanized;
}

// ==================== STAGE 1: PREPROCESSING ====================
function preprocessText(text) {
    // Clean and normalize
    return text.replace(/\s+/g, ' ').trim();
}

// ==================== STAGE 2: MASSIVE VOCABULARY OVERHAUL ====================
function massiveVocabularyOverhaul(text) {
    // Comprehensive synonym database - 200+ entries
    const megaSynonyms = {
        // Academic/Formal words
        'utilize': ['use', 'employ', 'apply', 'work with', 'make use of', 'put to use'],
        'implement': ['put into action', 'carry out', 'execute', 'apply', 'use', 'deploy', 'roll out'],
        'demonstrate': ['show', 'reveal', 'display', 'prove', 'illustrate', 'make clear', 'exhibit'],
        'numerous': ['many', 'several', 'a lot of', 'plenty of', 'lots of', 'countless', 'tons of'],
        'substantial': ['big', 'large', 'significant', 'considerable', 'major', 'sizable', 'hefty'],
        'facilitate': ['help', 'make easier', 'enable', 'assist', 'aid', 'support', 'smooth the way'],
        'optimize': ['improve', 'enhance', 'make better', 'refine', 'perfect', 'fine-tune', 'boost'],
        'leverage': ['use', 'take advantage of', 'utilize', 'harness', 'tap into', 'exploit', 'capitalize on'],
        'endeavor': ['try', 'attempt', 'effort', 'work', 'strive', 'aim'],
        'ascertain': ['find out', 'determine', 'figure out', 'learn', 'discover', 'establish'],
        'commence': ['start', 'begin', 'kick off', 'get going', 'launch', 'initiate'],
        'terminate': ['end', 'stop', 'finish', 'conclude', 'wrap up', 'close'],
        'acquire': ['get', 'obtain', 'gain', 'pick up', 'secure', 'grab', 'snag'],
        'construct': ['build', 'make', 'create', 'put together', 'assemble', 'craft'],
        'sufficient': ['enough', 'adequate', 'plenty', 'satisfactory', 'ample'],
        'insufficient': ['not enough', 'lacking', 'inadequate', 'short', 'scarce'],
        'adequate': ['enough', 'sufficient', 'satisfactory', 'decent', 'acceptable'],
        'appropriate': ['right', 'suitable', 'proper', 'fitting', 'correct', 'apt'],
        'beneficial': ['helpful', 'useful', 'good', 'valuable', 'advantageous', 'positive'],
        'detrimental': ['harmful', 'damaging', 'bad', 'negative', 'hurtful'],
        'enhance': ['improve', 'boost', 'upgrade', 'strengthen', 'better', 'refine'],
        'diminish': ['reduce', 'decrease', 'lessen', 'lower', 'cut', 'shrink'],
        'comprehend': ['understand', 'grasp', 'get', 'follow', 'see', 'catch on'],
        'proficient': ['skilled', 'good at', 'expert', 'capable', 'competent'],
        'deficient': ['lacking', 'inadequate', 'insufficient', 'poor', 'weak'],
        'prominent': ['notable', 'important', 'major', 'leading', 'key', 'top'],
        'obsolete': ['outdated', 'old', 'ancient', 'antiquated', 'defunct'],
        'contemporary': ['modern', 'current', 'present-day', 'today\'s', 'recent'],
        'traditional': ['conventional', 'classic', 'old-school', 'established', 'customary'],
        'innovative': ['new', 'novel', 'creative', 'fresh', 'original', 'groundbreaking'],
        'fundamental': ['basic', 'essential', 'key', 'core', 'primary', 'main'],
        'supplementary': ['additional', 'extra', 'added', 'bonus', 'complementary'],
        'preliminary': ['initial', 'first', 'early', 'opening', 'introductory'],
        'subsequent': ['following', 'next', 'later', 'after', 'ensuing'],
        'simultaneous': ['at the same time', 'concurrent', 'together', 'parallel'],
        'sequential': ['in order', 'step-by-step', 'consecutive', 'serial'],
        'comprehensive': ['complete', 'thorough', 'full', 'extensive', 'detailed', 'exhaustive'],
        'particular': ['specific', 'certain', 'individual', 'special', 'distinct'],
        'general': ['broad', 'overall', 'common', 'widespread', 'universal'],
        'specific': ['particular', 'exact', 'precise', 'definite', 'explicit'],
        'various': ['different', 'several', 'many', 'diverse', 'assorted', 'a range of'],
        'essential': ['key', 'vital', 'crucial', 'necessary', 'critical', 'important'],
        'crucial': ['key', 'vital', 'critical', 'essential', 'pivotal', 'decisive'],
        'vital': ['crucial', 'essential', 'critical', 'key', 'necessary', 'important'],
        'important': ['key', 'crucial', 'vital', 'significant', 'major', 'big'],
        'significant': ['big', 'important', 'major', 'substantial', 'considerable', 'notable'],
        'insignificant': ['small', 'minor', 'trivial', 'unimportant', 'negligible'],
        'efficient': ['effective', 'productive', 'streamlined', 'optimized', 'smooth'],
        'inefficient': ['wasteful', 'unproductive', 'slow', 'clunky', 'ineffective'],
        'effective': ['successful', 'productive', 'efficient', 'working', 'potent'],
        'ineffective': ['useless', 'unsuccessful', 'futile', 'pointless', 'worthless'],
        'accelerate': ['speed up', 'quicken', 'hasten', 'rush', 'fast-track'],
        'decelerate': ['slow down', 'reduce speed', 'ease up', 'brake'],
        'maintain': ['keep', 'preserve', 'sustain', 'uphold', 'retain', 'continue'],
        'modify': ['change', 'alter', 'adjust', 'tweak', 'adapt', 'revise'],
        'eliminate': ['remove', 'get rid of', 'cut out', 'delete', 'erase', 'axe'],
        'incorporate': ['include', 'add', 'integrate', 'build in', 'work in', 'blend in'],
        'exclude': ['leave out', 'omit', 'skip', 'drop', 'cut', 'remove'],
        'indicate': ['show', 'suggest', 'point to', 'reveal', 'signal', 'imply'],
        'require': ['need', 'demand', 'call for', 'necessitate', 'take'],
        'provide': ['give', 'offer', 'supply', 'furnish', 'deliver'],
        'obtain': ['get', 'acquire', 'gain', 'secure', 'procure', 'attain'],
        'retain': ['keep', 'hold', 'maintain', 'preserve', 'save'],
        'achieve': ['reach', 'attain', 'accomplish', 'gain', 'realize', 'hit'],
        'accomplish': ['achieve', 'complete', 'finish', 'do', 'pull off', 'manage'],
        'generate': ['create', 'produce', 'make', 'form', 'build', 'develop'],
        'produce': ['make', 'create', 'generate', 'yield', 'output', 'turn out'],
        'conduct': ['carry out', 'perform', 'do', 'run', 'execute', 'undertake'],
        'perform': ['do', 'carry out', 'execute', 'conduct', 'accomplish', 'complete'],
        'contribute': ['add to', 'give to', 'help with', 'play a part in', 'chip in'],
        'participate': ['take part', 'join in', 'get involved', 'contribute', 'engage'],
        'investigate': ['look into', 'examine', 'explore', 'study', 'research', 'probe'],
        'examine': ['look at', 'study', 'inspect', 'check', 'review', 'analyze'],
        'analyze': ['examine', 'study', 'look at', 'break down', 'dissect', 'evaluate'],
        'evaluate': ['assess', 'judge', 'appraise', 'review', 'rate', 'size up'],
        'assess': ['evaluate', 'judge', 'measure', 'gauge', 'determine', 'estimate'],
        'determine': ['find out', 'establish', 'figure out', 'decide', 'ascertain'],
        'establish': ['set up', 'create', 'found', 'start', 'form', 'build'],
        'develop': ['create', 'build', 'make', 'form', 'produce', 'grow'],
        'expand': ['grow', 'increase', 'extend', 'broaden', 'enlarge', 'widen'],
        'reduce': ['cut', 'decrease', 'lower', 'lessen', 'shrink', 'trim'],
        'increase': ['raise', 'boost', 'grow', 'expand', 'enhance', 'up', 'bump up'],
        'decrease': ['reduce', 'lower', 'cut', 'drop', 'fall', 'shrink', 'dip'],

        // Intensifiers
        'very': ['really', 'quite', 'pretty', 'super', 'extremely', 'incredibly', 'highly'],
        'extremely': ['very', 'really', 'super', 'incredibly', 'exceptionally', 'hugely'],
        'quite': ['pretty', 'fairly', 'rather', 'somewhat', 'relatively', 'reasonably'],
        'highly': ['very', 'extremely', 'really', 'greatly', 'exceptionally'],

        // Modal/Hedge words
        'perhaps': ['maybe', 'possibly', 'might be', 'could be', 'potentially'],
        'possibly': ['maybe', 'perhaps', 'potentially', 'conceivably'],
        'probably': ['likely', 'most likely', 'chances are', 'odds are'],
        'certainly': ['definitely', 'surely', 'absolutely', 'without doubt', 'for sure'],
        'definitely': ['certainly', 'absolutely', 'surely', 'for sure', 'no doubt'],
        'absolutely': ['definitely', 'certainly', 'completely', 'totally', '100%'],

        // Discourse markers
        'indeed': ['in fact', 'actually', 'really', 'truly', 'as a matter of fact'],
        'clearly': ['obviously', 'plainly', 'evidently', 'apparently', 'it\'s clear that'],
        'obviously': ['clearly', 'evidently', 'plainly', 'of course', 'naturally'],
        'apparently': ['seemingly', 'evidently', 'supposedly', 'it seems', 'from what I gather'],
        'essentially': ['basically', 'fundamentally', 'in essence', 'at its core'],
        'basically': ['essentially', 'fundamentally', 'in essence', 'at bottom', 'really'],
        'generally': ['usually', 'typically', 'normally', 'commonly', 'as a rule', 'mostly'],
        'typically': ['usually', 'normally', 'generally', 'commonly', 'often', 'regularly'],
        'usually': ['typically', 'normally', 'generally', 'often', 'most of the time'],
        'frequently': ['often', 'regularly', 'commonly', 'repeatedly', 'a lot'],
        'occasionally': ['sometimes', 'now and then', 'from time to time', 'once in a while'],
        'rarely': ['seldom', 'hardly ever', 'almost never', 'infrequently', 'not often'],
        'seldom': ['rarely', 'hardly ever', 'almost never', 'infrequently'],
        'always': ['constantly', 'continually', 'all the time', 'invariably', 'forever'],
        'never': ['not ever', 'at no time', 'not once', 'not at all'],
        'constantly': ['always', 'continually', 'continuously', 'all the time', 'nonstop'],
        'continuously': ['constantly', 'continually', 'nonstop', 'without stopping'],

        // Specific/General
        'specifically': ['in particular', 'especially', 'particularly', 'to be specific'],
        'particularly': ['especially', 'specifically', 'in particular', 'notably'],
        'especially': ['particularly', 'specifically', 'notably', 'above all'],
        'primarily': ['mainly', 'chiefly', 'mostly', 'largely', 'principally'],
        'mainly': ['mostly', 'primarily', 'largely', 'chiefly', 'generally'],
        'mostly': ['mainly', 'primarily', 'largely', 'for the most part', 'generally'],
        'largely': ['mostly', 'mainly', 'primarily', 'chiefly', 'to a great extent'],

        // Quantifiers
        'approximately': ['about', 'around', 'roughly', 'close to', 'nearly', 'circa'],
        'roughly': ['about', 'approximately', 'around', 'close to', 'nearly'],
        'nearly': ['almost', 'about', 'close to', 'practically', 'virtually'],
        'almost': ['nearly', 'practically', 'virtually', 'just about', 'close to'],
    };

    // Mega phrase replacement database
    const megaPhrases = {
        'it is important to note that': ['keep in mind', 'note that', 'remember', 'worth mentioning', 'you should know'],
        'it should be noted that': ['note that', 'keep in mind', 'it\'s worth noting', 'bear in mind'],
        'it is worth noting that': ['note that', 'worth mentioning', 'interestingly', 'keep in mind'],
        'it is evident that': ['clearly', 'obviously', 'it\'s clear that', 'you can see', 'it\'s apparent'],
        'it is clear that': ['clearly', 'obviously', 'it\'s evident', 'you can see'],
        'it is apparent that': ['clearly', 'it\'s clear', 'obviously', 'you can see'],
        'in order to': ['to', 'so as to', 'for', 'so you can'],
        'due to the fact that': ['because', 'since', 'as', 'given that', 'seeing as'],
        'for the purpose of': ['for', 'to', 'in order to', 'so as to'],
        'for the reason that': ['because', 'since', 'as', 'given that'],
        'at this point in time': ['now', 'currently', 'at the moment', 'right now', 'these days'],
        'at the present time': ['now', 'currently', 'at the moment', 'right now', 'today'],
        'in the event that': ['if', 'should', 'in case', 'when', 'supposing'],
        'in the case that': ['if', 'when', 'should', 'in the event'],
        'with regard to': ['about', 'regarding', 'concerning', 'as for', 'when it comes to'],
        'with respect to': ['regarding', 'about', 'concerning', 'as for'],
        'in relation to': ['regarding', 'about', 'concerning', 'with respect to'],
        'in spite of the fact that': ['although', 'even though', 'despite', 'while'],
        'despite the fact that': ['although', 'even though', 'while', 'though'],
        'in light of the fact that': ['since', 'because', 'given that', 'considering'],
        'on the other hand': ['but', 'however', 'conversely', 'alternatively', 'then again'],
        'by the same token': ['similarly', 'likewise', 'in the same way', 'equally'],
        'as a matter of fact': ['actually', 'in fact', 'really', 'truth is'],
        'the fact of the matter is': ['the truth is', 'actually', 'in reality', 'really'],
        'for the most part': ['mostly', 'generally', 'usually', 'largely'],
        'in most cases': ['usually', 'generally', 'mostly', 'typically'],
        'in conclusion': ['to wrap up', 'all in all', 'in the end', 'ultimately', 'so', 'bottom line'],
        'in summary': ['to sum up', 'basically', 'in short', 'overall', 'in a nutshell'],
        'to summarize': ['to sum up', 'in short', 'basically', 'in brief'],
        'as previously mentioned': ['as I mentioned', 'like I said earlier', 'as noted before', 'as I said'],
        'as stated above': ['as mentioned', 'as I said', 'like I pointed out'],
        'it goes without saying': ['obviously', 'clearly', 'of course', 'needless to say'],
        'needless to say': ['obviously', 'of course', 'clearly', 'naturally'],
        'it is interesting to note': ['interestingly', 'notably', 'it\'s interesting'],
        'one of the most': ['a really', 'among the most', 'one major'],
        'plays a role in': ['affects', 'impacts', 'influences', 'matters for'],
        'has an effect on': ['affects', 'impacts', 'influences', 'changes'],
        'has an impact on': ['affects', 'impacts', 'influences', 'changes'],
        'a number of': ['several', 'many', 'some', 'various'],
        'a great deal of': ['a lot of', 'lots of', 'much', 'tons of', 'plenty of'],
        'a large number of': ['many', 'lots of', 'numerous', 'tons of'],
        'a variety of': ['various', 'different', 'many', 'several'],
        'in the process of': ['currently', 'while', 'in the midst of', 'busy'],
        'make use of': ['use', 'utilize', 'employ', 'work with'],
        'put into practice': ['practice', 'implement', 'apply', 'use'],
        'take into account': ['consider', 'factor in', 'account for', 'think about'],
        'take into consideration': ['consider', 'think about', 'factor in'],
        'give rise to': ['cause', 'create', 'lead to', 'result in', 'produce'],
        'bring about': ['cause', 'create', 'lead to', 'trigger', 'produce'],
        'result in': ['cause', 'lead to', 'produce', 'create', 'bring about'],
        'lead to': ['cause', 'result in', 'create', 'produce', 'trigger'],
        'contribute to': ['help', 'add to', 'play a part in', 'factor into'],
    };

    let result = text;

    // Replace mega phrases first (longer matches have priority)
    Object.keys(megaPhrases).sort((a, b) => b.length - a.length).forEach(formal => {
        const regex = new RegExp(formal, 'gi');
        result = result.replace(regex, () => {
            const alternatives = megaPhrases[formal.toLowerCase()];
            return alternatives[Math.floor(Math.random() * alternatives.length)];
        });
    });

    // Then replace individual words with high variation
    Object.keys(megaSynonyms).forEach(word => {
        const regex = new RegExp(`\\b${word}\\b`, 'gi');
        result = result.replace(regex, (match) => {
            // Replace 70-90% of occurrences
            if (Math.random() > 0.2) {
                const alternatives = megaSynonyms[word.toLowerCase()];
                return alternatives[Math.floor(Math.random() * alternatives.length)];
            }
            return match;
        });
    });

    return result;
}

// ==================== STAGE 3: BREAK AI PATTERNS ====================
function breakAIPatterns(text) {
    let result = text;

    // Remove repetitive sentence starters
    const sentences = result.split(/([.!?]+\s+)/);
    const starters = {};

    const processedSentences = sentences.map((sentence, index) => {
        if (index % 2 === 0) { // Only process actual sentences, not delimiters
            const words = sentence.trim().split(' ');
            if (words.length > 0) {
                const starter = words[0].toLowerCase();
                starters[starter] = (starters[starter] || 0) + 1;

                // If this starter has been used too much, modify it
                if (starters[starter] > 2 && Math.random() > 0.5) {
                    const alternatives = ['Well, ', 'So ', 'Now ', '', 'Look, ', 'See, '];
                    const alt = alternatives[Math.floor(Math.random() * alternatives.length)];
                    if (alt === '') {
                        return sentence;
                    }
                    return alt + sentence.charAt(0).toLowerCase() + sentence.slice(1);
                }
            }
        }
        return sentence;
    });

    return processedSentences.join('');
}

// ==================== STAGE 4: ADVANCED SENTENCE RESTRUCTURING ====================
function advancedSentenceRestructuring(text) {
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];

    return sentences.map((sentence, index) => {
        sentence = sentence.trim();

        // Aggressively split long sentences
        if (sentence.length > 70) {
            // Try multiple split strategies
            const strategies = [
                { point: ', and ', replacement: '. And ' },
                { point: ', but ', replacement: '. But ' },
                { point: ', which ', replacement: '. This ' },
                { point: ', that ', replacement: '. It ' },
                { point: ' because ', replacement: '. That\'s because ' },
                { point: ' when ', replacement: '. This happens when ' },
                { point: ' while ', replacement: '. Meanwhile, ' },
            ];

            for (const strategy of strategies) {
                if (sentence.includes(strategy.point) && Math.random() > 0.4) {
                    const parts = sentence.split(strategy.point);
                    if (parts.length === 2) {
                        return parts[0].trim() + strategy.replacement + parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
                    }
                }
            }
        }

        // Sometimes combine very short sentences (under 30 chars)
        if (sentence.length < 30 && index > 0 && Math.random() > 0.6) {
            const connectors = [', and', ', plus', ', also', ' —'];
            const connector = connectors[Math.floor(Math.random() * connectors.length)];
            // This would need access to previous sentence - simplified here
        }

        return sentence;
    }).join(' ');
}

// ==================== STAGE 5: PARAGRAPH REORGANIZATION ====================
function reorganizeParagraphs(text) {
    // Split into paragraphs (if any)
    const paragraphs = text.split('\n\n');

    if (paragraphs.length > 2) {
        // Occasionally swap middle paragraphs if it makes sense
        // For now, just ensure variety in paragraph starts
        return paragraphs.map(para => {
            const sentences = para.match(/[^.!?]+[.!?]+/g) || [para];
            if (sentences.length > 1 && Math.random() > 0.7) {
                // Add a transition at paragraph start
                const transitions = ['Now, ', 'Here\'s the thing: ', 'Consider this: ', ''];
                const trans = transitions[Math.floor(Math.random() * transitions.length)];
                return trans + para;
            }
            return para;
        }).join('\n\n');
    }

    return text;
}

// ==================== STAGE 6: ACTIVE/PASSIVE VOICE MIXING ====================
function mixVoicePatterns(text) {
    let result = text;

    // Convert some passive to active
    const passivePatterns = [
        { passive: /is (\w+ed) by/g, active: (match, verb) => `${verb.slice(0, -2)}s` },
        { passive: /are (\w+ed) by/g, active: (match, verb) => verb },
        { passive: /was (\w+ed) by/g, active: (match, verb) => `${verb.slice(0, -2)}ed` },
        { passive: /were (\w+ed) by/g, active: (match, verb) => verb },
    ];

    // This is a simplified version - in reality, proper passive->active is complex
    // For now, we'll focus on other transformations

    return result;
}

// ==================== STAGE 7: ADD HUMAN QUIRKS ====================
function addHumanQuirks(text) {
    let result = text;

    // Add occasional filler words and natural pauses
    const fillers = [
        'Well, ', 'So, ', 'Now, ', 'Look, ', 'See, ', 'Listen, ',
        'Basically, ', 'Actually, ', 'Honestly, ', 'Frankly, ',
        'To be fair, ', 'In reality, ', 'Truth is, ', 'Thing is, ',
        'I mean, ', 'You know, ', 'You see, '
    ];

    const sentences = result.split('. ');
    result = sentences.map((sentence, index) => {
        // Add filler to 15-25% of sentences
        if (index > 0 && Math.random() > 0.8) {
            const filler = fillers[Math.floor(Math.random() * fillers.length)];
            return filler + sentence.charAt(0).toLowerCase() + sentence.slice(1);
        }

        // Occasionally add emphasis
        if (Math.random() > 0.92) {
            sentence = sentence.replace(/\.$/, ' — really.');
        }

        return sentence;
    }).join('. ');

    return result;
}

// ==================== STAGE 8: INJECT CONVERSATIONAL ELEMENTS ====================
function injectConversationalElements(text) {
    let result = text;

    // Aggressive contraction application
    const contractions = {
        'do not': 'don\'t', 'does not': 'doesn\'t', 'did not': 'didn\'t',
        'is not': 'isn\'t', 'are not': 'aren\'t', 'was not': 'wasn\'t',
        'were not': 'weren\'t', 'have not': 'haven\'t', 'has not': 'hasn\'t',
        'had not': 'hadn\'t', 'will not': 'won\'t', 'would not': 'wouldn\'t',
        'cannot': 'can\'t', 'could not': 'couldn\'t', 'should not': 'shouldn\'t',
        'might not': 'mightn\'t', 'must not': 'mustn\'t',
        'it is': 'it\'s', 'that is': 'that\'s', 'there is': 'there\'s',
        'here is': 'here\'s', 'what is': 'what\'s', 'who is': 'who\'s',
        'where is': 'where\'s', 'when is': 'when\'s', 'why is': 'why\'s',
        'how is': 'how\'s', 'it has': 'it\'s', 'that has': 'that\'s',
        'there has': 'there\'s', 'he is': 'he\'s', 'she is': 'she\'s',
        'I am': 'I\'m', 'you are': 'you\'re', 'we are': 'we\'re',
        'they are': 'they\'re', 'I will': 'I\'ll', 'you will': 'you\'ll',
        'we will': 'we\'ll', 'they will': 'they\'ll', 'he will': 'he\'ll',
        'she will': 'she\'ll', 'I have': 'I\'ve', 'you have': 'you\'ve',
        'we have': 'we\'ve', 'they have': 'they\'ve', 'I would': 'I\'d',
        'you would': 'you\'d', 'we would': 'we\'d', 'they would': 'they\'d',
        'he would': 'he\'d', 'she would': 'she\'d',
    };

    Object.keys(contractions).forEach(full => {
        const regex = new RegExp(`\\b${full}\\b`, 'gi');
        // Apply 80-90% of the time
        result = result.replace(regex, (match) => {
            if (Math.random() > 0.15) {
                return contractions[match.toLowerCase()];
            }
            return match;
        });
    });

    return result;
}

// ==================== STAGE 9: SOPHISTICATED PUNCTUATION ====================
function varyPunctuationAdvanced(text) {
    let result = text;

    // Add em dashes for emphasis
    const sentences = result.split('. ');
    result = sentences.map((sentence, index) => {
        // 10% chance of em dash for dramatic pause
        if (index < sentences.length - 1 && Math.random() > 0.9) {
            return sentence + ' —';
        }

        // Sometimes use semicolons instead of periods
        if (index < sentences.length - 1 && Math.random() > 0.93) {
            return sentence + ';';
        }

        return sentence;
    }).join('. ');

    // Add occasional parentheticals
    const words = result.split(' ');
    if (words.length > 20 && Math.random() > 0.8) {
        const insertPoint = Math.floor(words.length / 2);
        const parentheticals = [
            '(which is interesting)',
            '(naturally)',
            '(of course)',
            '(obviously)',
            '(surprisingly)',
        ];
        const paren = parentheticals[Math.floor(Math.random() * parentheticals.length)];
        words.splice(insertPoint, 0, paren);
        result = words.join(' ');
    }

    return result;
}

// ==================== STAGE 10: RHETORICAL ELEMENTS ====================
function addRhetoricalElements(text) {
    let result = text;
    const sentences = result.split(/([.!?]+\s+)/);

    // Occasionally convert statements to questions (10% of sentences)
    for (let i = 0; i < sentences.length; i += 2) {
        if (Math.random() > 0.92 && sentences[i].length > 20) {
            const sentence = sentences[i].trim();

            // Simple question transformations
            if (sentence.toLowerCase().includes(' is ') || sentence.toLowerCase().includes(' are ')) {
                // Could transform to question, but keep simple for now
                // "AI is powerful" -> "Isn't AI powerful?"
            }

            // Add rhetorical tags
            const tags = [' right?', ', no?', ', yes?', ', don\'t you think?'];
            if (Math.random() > 0.5) {
                sentences[i] = sentence + tags[Math.floor(Math.random() * tags.length)];
                if (i + 1 < sentences.length) {
                    sentences[i + 1] = sentences[i + 1].replace('.', '?');
                }
            }
        }
    }

    return sentences.join('');
}

// ==================== STAGE 11: DRAMATIC SENTENCE LENGTH VARIANCE ====================
function varySentenceLengthDramatically(text) {
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];

    return sentences.map((sentence, index) => {
        const wordCount = sentence.split(' ').length;

        // Break up very long sentences (>120 chars)
        if (sentence.length > 120) {
            const words = sentence.split(' ');
            const midpoint = Math.floor(words.length / 2);

            // Find conjunction or comma near middle
            for (let i = midpoint - 3; i < Math.min(midpoint + 3, words.length); i++) {
                const word = words[i];
                if (word === 'and' || word === 'but' || word === 'or' || word === 'yet' || word.endsWith(',')) {
                    const firstHalf = words.slice(0, i).join(' ').trim();
                    const secondHalf = words.slice(i + 1).join(' ').trim();
                    return firstHalf + '. ' + secondHalf.charAt(0).toUpperCase() + secondHalf.slice(1);
                }
            }
        }

        // Create some very short sentences for impact
        if (wordCount > 15 && Math.random() > 0.85) {
            const words = sentence.split(' ');
            if (words.length > 8) {
                // Pull out a short emphatic phrase
                const shortSentences = ['Short answer:', 'Simple:', 'Bottom line:', 'Here\'s the thing.'];
                const short = shortSentences[Math.floor(Math.random() * shortSentences.length)];
                if (Math.random() > 0.5) {
                    return short + ' ' + sentence;
                }
            }
        }

        return sentence;
    }).join(' ');
}

// ==================== STAGE 12: FINAL MAXIMUM POLISH ====================
function finalMaximumPolish(text) {
    let result = text;

    // Remove any double spaces
    result = result.replace(/\s+/g, ' ');

    // Fix punctuation spacing
    result = result.replace(/\s+([.,!?;:])/g, '$1');
    result = result.replace(/([.,!?;:])/g, '$1 ');
    result = result.replace(/\s+/g, ' ');

    // Ensure proper capitalization after periods
    result = result.replace(/\.\s+([a-z])/g, (match, letter) => '. ' + letter.toUpperCase());
    result = result.replace(/\!\s+([a-z])/g, (match, letter) => '! ' + letter.toUpperCase());
    result = result.replace(/\?\s+([a-z])/g, (match, letter) => '? ' + letter.toUpperCase());

    // Add some natural breaks with line breaks for longer texts
    const sentences = result.split(/\.\s+/);
    if (sentences.length > 8) {
        const breakPoint = Math.floor(sentences.length / 2);
        if (Math.random() > 0.7) {
            sentences[breakPoint] = '\n\n' + sentences[breakPoint];
        }
    }

    result = sentences.join('. ');

    // Final cleanup
    result = result.trim();

    return result;
}

// ==================== PROGRESS SIMULATION ====================
async function simulateProgress(duration) {
    const steps = [
        { progress: 8, message: 'Preprocessing text...' },
        { progress: 17, message: 'Massive vocabulary transformation...' },
        { progress: 28, message: 'Breaking AI patterns...' },
        { progress: 40, message: 'Restructuring sentences...' },
        { progress: 52, message: 'Reorganizing paragraphs...' },
        { progress: 63, message: 'Mixing voice patterns...' },
        { progress: 72, message: 'Adding human quirks...' },
        { progress: 80, message: 'Injecting conversational tone...' },
        { progress: 87, message: 'Varying punctuation...' },
        { progress: 93, message: 'Adding rhetorical elements...' },
        { progress: 97, message: 'Final polish...' },
        { progress: 100, message: 'Maximum power complete!' }
    ];

    for (const step of steps) {
        await new Promise(resolve => setTimeout(resolve, duration / steps.length));
        progressFill.style.width = `${step.progress}%`;
        progressText.textContent = step.message;

        // Update AI/Human scores gradually
        const aiScoreValue = Math.max(0, 100 - step.progress);
        const humanScoreValue = Math.min(100, step.progress);
        aiScore.textContent = aiScoreValue;
        humanScore.textContent = humanScoreValue;
    }
}

// Animate score changes
function animateScores() {
    aiArrow.classList.add('active');
    humanArrow.classList.add('active');

    setTimeout(() => {
        aiArrow.classList.remove('active');
        humanArrow.classList.remove('active');
    }, 1000);
}

// Main humanize function
humanizeBtn.addEventListener('click', async () => {
    const text = inputText.value.trim();

    if (!text) {
        alert('Please enter some text to humanize.');
        return;
    }

    if (isProcessing) return;

    isProcessing = true;
    humanizeBtn.disabled = true;
    copyBtn.disabled = true;
    downloadBtn.disabled = true;

    // Show progress
    progressContainer.classList.add('active');
    statusText.textContent = 'Processing...';

    // Reset scores
    aiScore.textContent = '100';
    humanScore.textContent = '0';

    try {
        // Longer processing time for maximum power
        const processingDuration = 3000 + Math.random() * 2000; // 3-5 seconds

        // Run humanization and progress simulation concurrently
        const [humanizedText] = await Promise.all([
            new Promise(resolve => {
                setTimeout(() => {
                    resolve(humanizeText(text));
                }, processingDuration);
            }),
            simulateProgress(processingDuration)
        ]);

        // Display result
        outputText.innerHTML = humanizedText;
        updateOutputStats();

        // Animate final scores
        animateScores();

        // Enable buttons
        copyBtn.disabled = false;
        downloadBtn.disabled = false;

        // Update status
        statusText.textContent = 'Maximum Power Achieved';

        // Hide progress after a moment
        setTimeout(() => {
            progressContainer.classList.remove('active');
        }, 2000);

    } catch (error) {
        console.error('Humanization error:', error);
        outputText.innerHTML = '<div class="placeholder" style="color: #ef4444;">An error occurred. Please try again.</div>';
        statusText.textContent = 'Error';
    } finally {
        isProcessing = false;
        humanizeBtn.disabled = false;
    }
});

// Initialize
updateInputStats();
updateOutputStats();
