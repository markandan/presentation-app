import React, { useState, useEffect, useCallback } from 'react';
import SectionContent from './components/SectionContent.jsx';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

// Parse Markdown with marked and sanitize with DOMPurify
const parseMarkdown = (text) => {
  if (!text) return '<p>No content provided.</p>';
  try {
    const rawHtml = marked.parse(text);
    const sanitizedHtml = DOMPurify.sanitize(rawHtml, {
      ALLOWED_TAGS: ['p', 'strong', 'em', 'ul', 'li', 'h1', 'h2', 'h3'],
      ALLOWED_ATTR: []
    });
    const styledHtml = sanitizedHtml.replace(
      /^(<p>)?(\w+)/,
      (match, pTag, word) => `${pTag || ""}<span style="color:#FF5F00">${word}</span>`
    );
    return styledHtml || '<p>Error rendering Markdown.</p>';
  } catch (err) {
    console.error('Markdown parsing error:', err);
    return '<p>Error rendering Markdown. Check console.</p>';
  }
};

// Parse stage Markdown into stage description, sections, and subsections
const parseStageMarkdown = (markdown) => {
  const lines = markdown.trim().split('\n');
  let description = '';
  const sections = [];

  let currentSection = null;
  let stagetitle = '';
  lines.forEach(line => {
    if (line.startsWith('# ')) {
      stagetitle = line.replace('# ', '').trim();
    }
    else if (line.startsWith('## ')) {
      if (currentSection) sections.push(currentSection);
      currentSection = { title: line.replace('## ', '').trim(), description: '', subsections: [] };
    } else if (line.startsWith('### ') && currentSection) {
      currentSection.subsections.push({ title: line.replace('### ', '').trim(), content: '' });
    } else if (currentSection && currentSection.subsections.length > 0) {
      currentSection.subsections[currentSection.subsections.length - 1].content += (currentSection.subsections[currentSection.subsections.length - 1].content ? '\n' : '') + line.trim();
    } else if (currentSection) {
      currentSection.description += (currentSection.description ? '\n' : '') + line.trim();
    } else {
      if (stagetitle) {
        description = line;
        stagetitle = ''
      }
    }
  });
  if (currentSection) sections.push(currentSection);

  return { description, sections };
};

const App = () => {
  const [stages, setStages] = useState([]);
  const [carouselItems, setCarouselItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const configResponse = await fetch('assets/config.json');
        if (!configResponse.ok) throw new Error('Failed to fetch config.json');
        const config = await configResponse.json();
        const loadedStages = await Promise.all(config.stages.map(async (stage) => {
          // Load stage Markdown
          let stageDescription = 'No description available.';
          let sectionsData = [];
          if (stage.markdown_file) {
            const stageMarkdownResponse = await fetch(`assets/markdown/${stage.markdown_file}`);
            if (!stageMarkdownResponse.ok) throw new Error(`Failed to fetch ${stage.markdown_file}`);
            const stageMarkdownText = await stageMarkdownResponse.text();
            const { description, sections } = parseStageMarkdown(stageMarkdownText);
            stageDescription = description;
            sectionsData = sections.map(section => ({
              ...section,
              video_url: config.sections.find(s => s.title === section.title)?.video_url || '',
              icon_url: config.sections.find(s => s.title === section.title)?.icon_url || ''
            }));
          }
          return { ...stage, description: stageDescription, sections: sectionsData };
        }));
        setStages(loadedStages);
        // Create carousel items: stages and sections with video_url and icon_url
        const items = loadedStages.flatMap(stage => [
          {
            type: 'stage',
            name: stage.name,
            description: stage.description,
            video_url: stage.video_url || '',
            icon_url: stage.icon_url || '',
            stagenumber: stage.stagenumber
          },
          ...stage.sections.map(section => ({
            type: 'section',
            stageName: stage.name,
            section: { ...section, video_url: section.video_url || '', icon_url: section.icon_url || '' },
          }))
        ]);
        setCarouselItems(items);
        if (items.length > 0) {
          setSelectedItem(items[0]);
        }
        setLoading(false);
      } catch (err) {
        console.error('Error loading data:', err);
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleItemClick = useCallback((item) => {
    setSelectedItem(item);
  }, []);

  const getCurrentIndex = useCallback(() => {
    return carouselItems.findIndex(
      item =>
        (item.type === 'stage' && selectedItem?.type === 'stage' && item.name === selectedItem.name) ||
        (item.type === 'section' && selectedItem?.type === 'section' &&
          item.stageName === selectedItem.stageName &&
          item.section.title === selectedItem.section.title)
    );
  }, [carouselItems, selectedItem]);

  const handlePrev = useCallback(() => {
    const index = getCurrentIndex();
    if (index > 0) {
      setSelectedItem(carouselItems[index - 1]);
    }
  }, [carouselItems, getCurrentIndex]);

  const handleNext = useCallback(() => {
    const index = getCurrentIndex();
    if (index < carouselItems.length - 1) {
      setSelectedItem(carouselItems[index + 1]);
    }
  }, [carouselItems, getCurrentIndex]);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <SectionContent
        selectedItem={selectedItem}
        loading={loading}
        parseMarkdown={parseMarkdown}
        getCurrentIndex={getCurrentIndex}
        handlePrev={handlePrev}
        handleNext={handleNext}
        carouselItems={carouselItems}
        onItemClick={handleItemClick}
      />
    </div>
  );
};

export default App;