import React, { useState, useEffect, useRef } from 'react';

// Component to render content with images
const ContentRenderer = ({ content }) => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    // Load images from localStorage
    const storedImages = JSON.parse(localStorage.getItem('editorImages') || '[]');
    setImages(storedImages);
  }, []);

  const renderContent = (text) => {
    if (!text) return '';

    // Split content by image placeholders
    const parts = text.split(/\[IMAGE:([^:]+):([^\]]+)\]/g);
    
    return parts.map((part, index) => {
      // If this is an image ID (odd index), render the image
      if (index % 2 === 1) {
        const imageId = part;
        const image = images.find(img => img.id === imageId);
        
        if (image) {
          return (
            <div key={index} className="my-4">
              <img 
                src={image.data} 
                alt={image.name}
                className="max-w-full h-auto rounded-lg shadow-sm border border-slate-200"
                style={{ maxHeight: '400px', objectFit: 'contain' }}
              />
              <p className="text-sm text-slate-500 mt-2 text-center italic">
                {image.name}
              </p>
            </div>
          );
        } else {
          return (
            <div key={index} className="my-4 p-4 bg-slate-100 border border-slate-200 rounded-lg">
              <p className="text-slate-500 text-sm">Image not found: {imageId}</p>
            </div>
          );
        }
      }
      
      // Regular text content
      return (
        <span key={index} className="whitespace-pre-wrap">
          {part}
        </span>
      );
    });
  };

  return (
    <div className="prose prose-slate max-w-none">
      {renderContent(content)}
    </div>
  );
};

const PostEditor = ({ onClose, onSave, onPublish, initialData = null }) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [subtitle, setSubtitle] = useState(initialData?.subtitle || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [showCommands, setShowCommands] = useState(false);
  // const [isDraft, setIsDraft] = useState(true); // Will be used for future features
  const [postType, setPostType] = useState(initialData?.postType || 'free');
  const [customSlug, setCustomSlug] = useState(initialData?.customSlug || '');
  const [customSlugEnabled, setCustomSlugEnabled] = useState(!!initialData?.customSlug);
  const [isSaved, setIsSaved] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [showTableEditor, setShowTableEditor] = useState(false);
  const [tableConfig, setTableConfig] = useState({ rows: 3, cols: 3 });
  const [searchQuery, setSearchQuery] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  // const [selectedCategory, setSelectedCategory] = useState('Basic blocks'); // Will be used for future features
  
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const commandsRef = useRef(null);
  const fileInputRef = useRef(null);

  // Emoji data
  const emojiCategories = {
    'Smileys & People': ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😙', '😋', '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔', '🤐', '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '🤥', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮', '🤧', '🥵', '🥶', '🥴', '😵', '🤯', '🤠', '🥳', '😎', '🤓', '🧐', '😕', '😟', '🙁', '☹️', '😮', '😯', '😲', '😳', '🥺', '😦', '😧', '😨', '😰', '😥', '😢', '😭', '😱', '😖', '😣', '😞', '😓', '😩', '😫', '🥱', '😤', '😡', '😠', '🤬', '😈', '👿', '💀', '☠️', '💩', '🤡', '👹', '👺', '👻', '👽', '👾', '🤖', '😺', '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾'],
    'Animals & Nature': ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐽', '🐸', '🐵', '🙈', '🙉', '🙊', '🐒', '🐔', '🐧', '🐦', '🐤', '🐣', '🐥', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞', '🐜', '🦟', '🦗', '🕷️', '🕸️', '🦂', '🐢', '🐍', '🦎', '🦖', '🦕', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡', '🐠', '🐟', '🐬', '🐳', '🐋', '🦈', '🐊', '🐅', '🐆', '🦓', '🦍', '🐘', '🦏', '🦛', '🐪', '🐫', '🦙', '🦒', '🐃', '🐂', '🐄', '🐎', '🐖', '🐏', '🐑', '🦌', '🐐', '🐓', '🦃', '🦚', '🦜', '🦢', '🦩', '🕊️', '🐇', '🦝', '🦨', '🦡', '🦦', '🦥', '🐁', '🐀', '🐿️', '🦔'],
    'Food & Drink': ['🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🍆', '🥑', '🥦', '🥬', '🥒', '🌶️', '🫒', '🌽', '🥕', '🫑', '🥔', '🍠', '🥐', '🥖', '🍞', '🥨', '🥯', '🧀', '🥚', '🍳', '🧈', '🥞', '🧇', '🥓', '🥩', '🍗', '🍖', '🦴', '🌭', '🍔', '🍟', '🍕', '🫓', '🥙', '🌮', '🌯', '🫔', '🥗', '🥘', '🫕', '🥫', '🍝', '🍜', '🍲', '🍛', '🍣', '🍱', '🥟', '🦪', '🍤', '🍙', '🍚', '🍘', '🍥', '🥠', '🥮', '🍢', '🍡', '🍧', '🍨', '🍦', '🥧', '🧁', '🍰', '🎂', '🍮', '🍭', '🍬', '🍫', '🍿', '🍩', '🍪', '🌰', '🥜', '🍯'],
    'Activity': ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🎱', '🪀', '🏓', '🏸', '🏒', '🏑', '🥍', '🏏', '🪃', '🎣', '🤿', '🎽', '🎿', '🛷', '🥌', '🎯', '🪁', '🎪', '🤹', '🤹‍♀️', '🤹‍♂️', '🎭', '🩰', '🎨', '🎬', '🎤', '🎧', '🎼', '🎵', '🎶', '🪘', '🥁', '🪗', '🎸', '🪕', '🎺', '🎷', '🪗', '🎹', '🎮', '🕹️', '🎰', '🎲', '🧩', '🃏', '🎴', '🎯', '🎳', '🎮', '🕹️', '🎰', '🎲', '🧩', '🃏', '🎴', '🎯', '🎳'],
    'Travel & Places': ['🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑', '🚒', '🚐', '🛻', '🚚', '🚛', '🚜', '🏍️', '🛵', '🚲', '🛴', '🛹', '🛼', '🚁', '🛸', '✈️', '🛩️', '🛫', '🛬', '🪂', '💺', '🚀', '🛰️', '🚉', '🚞', '🚝', '🚄', '🚅', '🚈', '🚂', '🚆', '🚇', '🚊', '🚍', '🚘', '🚖', '🚡', '🚠', '🚟', '🎢', '🎡', '🎠', '⛵', '🛥️', '🚤', '⛴️', '🛳️', '🚢', '⚓', '🚧', '⛽', '🚨', '🚥', '🚦', '🛑', '🚏', '🗾', '🗺️', '🗿', '🗽', '🗼', '🏰', '🏯', '🏟️', '🎡', '🎢', '🎠', '⛲', '⛱️', '🏖️', '🏝️', '🏔️', '⛰️', '🌋', '🗻', '🏕️', '⛺', '🛖', '🏠', '🏡', '🏘️', '🏚️', '🏗️', '🏭', '🏢', '🏬', '🏣', '🏤', '🏥', '🏦', '🏨', '🏪', '🏫', '🏩', '💒', '🏛️', '⛪', '🕌', '🕍', '🛕', '🕋', '⛩️', '🛤️', '🛣️', '🗾', '🎑', '🏞️', '🌅', '🌄', '🌠', '🎇', '🎆', '🌇', '🌆', '🏙️', '🌃', '🌌', '🌉', '🌁']
  };

  // Auto-save functionality
  useEffect(() => {
    const autoSave = () => {
      if (title || content) {
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
      }
    };

    const timer = setTimeout(autoSave, 2000);
    return () => clearTimeout(timer);
  }, [title, content]);

  // Generate slug from title
  useEffect(() => {
    if (title && !customSlugEnabled) {
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .trim();
      setCustomSlug(slug);
    }
  }, [title, customSlugEnabled]);

  // Advanced command handlers
  const handleCommandSelect = (command) => {
    const contentElement = contentRef.current;
    if (contentElement) {
      const start = contentElement.selectionStart;
      const end = contentElement.selectionEnd;
      const text = content;
      
      let newText = '';
      let newCursorPos = start;
      
      switch (command) {
        // Basic blocks
        case 'h1':
          newText = text.slice(0, start) + '# ' + text.slice(start, end) + '\n\n' + text.slice(end);
          newCursorPos = start + 2 + (end - start);
          break;
        case 'h2':
          newText = text.slice(0, start) + '## ' + text.slice(start, end) + '\n\n' + text.slice(end);
          newCursorPos = start + 3 + (end - start);
          break;
        case 'h3':
          newText = text.slice(0, start) + '### ' + text.slice(start, end) + '\n\n' + text.slice(end);
          newCursorPos = start + 4 + (end - start);
          break;
        case 'numbered-list':
          newText = text.slice(0, start) + '1. ' + text.slice(start, end) + '\n' + text.slice(end);
          newCursorPos = start + 3 + (end - start);
          break;
        case 'bullet-list':
          newText = text.slice(0, start) + '- ' + text.slice(start, end) + '\n' + text.slice(end);
          newCursorPos = start + 2 + (end - start);
          break;
        case 'check-list':
          newText = text.slice(0, start) + '- [ ] ' + text.slice(start, end) + '\n' + text.slice(end);
          newCursorPos = start + 5 + (end - start);
          break;
        case 'paragraph':
          newText = text.slice(0, start) + text.slice(start, end) + '\n\n' + text.slice(end);
          newCursorPos = start + (end - start) + 2;
          break;
        case 'code-block':
          newText = text.slice(0, start) + '```\n' + text.slice(start, end) + '\n```\n\n' + text.slice(end);
          newCursorPos = start + 4 + (end - start);
          break;
        
        // Advanced
        case 'table':
          setShowTableEditor(true);
          setShowCommands(false);
          return;
        case 'quote':
          newText = text.slice(0, start) + '> ' + text.slice(start, end) + '\n\n' + text.slice(end);
          newCursorPos = start + 2 + (end - start);
          break;
        case 'divider':
          newText = text.slice(0, start) + '\n\n---\n\n' + text.slice(end);
          newCursorPos = start + 6;
          break;
        case 'callout':
          newText = text.slice(0, start) + '> 💡 **Callout**\n> ' + text.slice(start, end) + '\n\n' + text.slice(end);
          newCursorPos = start + 20 + (end - start);
          break;
        
        // Media
        case 'image':
          setShowImageUpload(true);
          setShowCommands(false);
          return;
        case 'gallery':
          newText = text.slice(0, start) + '\n\n[GALLERY]\n' + text.slice(start, end) + '\n[/GALLERY]\n\n' + text.slice(end);
          newCursorPos = start + 20 + (end - start);
          break;
        case 'video':
          newText = text.slice(0, start) + '\n\n[VIDEO]\n' + text.slice(start, end) + '\n[/VIDEO]\n\n' + text.slice(end);
          newCursorPos = start + 18 + (end - start);
          break;
        case 'audio':
          newText = text.slice(0, start) + '\n\n[AUDIO]\n' + text.slice(start, end) + '\n[/AUDIO]\n\n' + text.slice(end);
          newCursorPos = start + 18 + (end - start);
          break;
        
        // Others
        case 'emoji':
          setShowEmojiPicker(true);
          setShowCommands(false);
          return;
        case 'mention':
          newText = text.slice(0, start) + '@' + text.slice(start, end) + ' ' + text.slice(end);
          newCursorPos = start + 1 + (end - start) + 1;
          break;
        case 'link':
          newText = text.slice(0, start) + '[' + text.slice(start, end) + '](url)' + text.slice(end);
          newCursorPos = start + 1 + (end - start) + 1;
          break;
        case 'spoiler':
          newText = text.slice(0, start) + '||' + text.slice(start, end) + '||' + text.slice(end);
          newCursorPos = start + 2 + (end - start);
          break;
        
        // Media embeds
        case 'embed':
          newText = text.slice(0, start) + '\n\n[EMBED]\n' + text.slice(start, end) + '\n[/EMBED]\n\n' + text.slice(end);
          newCursorPos = start + 18 + (end - start);
          break;
        case 'youtube':
          newText = text.slice(0, start) + '\n\n[YOUTUBE]\n' + text.slice(start, end) + '\n[/YOUTUBE]\n\n' + text.slice(end);
          newCursorPos = start + 20 + (end - start);
          break;
        case 'twitter':
          newText = text.slice(0, start) + '\n\n[TWEET]\n' + text.slice(start, end) + '\n[/TWEET]\n\n' + text.slice(end);
          newCursorPos = start + 18 + (end - start);
          break;
        case 'instagram':
          newText = text.slice(0, start) + '\n\n[INSTAGRAM]\n' + text.slice(start, end) + '\n[/INSTAGRAM]\n\n' + text.slice(end);
          newCursorPos = start + 22 + (end - start);
          break;
        case 'tiktok':
          newText = text.slice(0, start) + '\n\n[TIKTOK]\n' + text.slice(start, end) + '\n[/TIKTOK]\n\n' + text.slice(end);
          newCursorPos = start + 18 + (end - start);
          break;
        
        default:
          return;
      }
      
      setContent(newText);
      setShowCommands(false);
      
      // Set cursor position
      setTimeout(() => {
        contentElement.focus();
        contentElement.setSelectionRange(newCursorPos, newCursorPos);
      }, 0);
    }
  };

  // Handle emoji selection
  const handleEmojiSelect = (emoji) => {
    const contentElement = contentRef.current;
    if (contentElement) {
      const start = contentElement.selectionStart;
      const end = contentElement.selectionEnd;
      const text = content;
      
      const newText = text.slice(0, start) + emoji + ' ' + text.slice(end);
      setContent(newText);
      setShowEmojiPicker(false);
      
      // Set cursor position
      setTimeout(() => {
        contentElement.focus();
        contentElement.setSelectionRange(start + emoji.length + 1, start + emoji.length + 1);
      }, 0);
    }
  };

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const contentElement = contentRef.current;
        if (contentElement) {
          const start = contentElement.selectionStart;
          const end = contentElement.selectionEnd;
          const text = content;
          
          // Create a unique ID for the image
          const imageId = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
          
          // Store image data separately and use a placeholder
          const imageMarkdown = `[IMAGE:${imageId}:${file.name}]\n\n`;
          const newText = text.slice(0, start) + imageMarkdown + text.slice(end);
          setContent(newText);
          setShowImageUpload(false);
          
          // Store the image data in a separate state or localStorage
          const imageData = {
            id: imageId,
            name: file.name,
            data: e.target.result,
            type: file.type
          };
          
          // Store in localStorage for persistence
          const existingImages = JSON.parse(localStorage.getItem('editorImages') || '[]');
          existingImages.push(imageData);
          localStorage.setItem('editorImages', JSON.stringify(existingImages));
          
          // Set cursor position
          setTimeout(() => {
            contentElement.focus();
            contentElement.setSelectionRange(start + imageMarkdown.length, start + imageMarkdown.length);
          }, 0);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Generate table HTML
  const generateTable = () => {
    const { rows, cols } = tableConfig;
    let tableHTML = '\n\n|';
    for (let i = 0; i < cols; i++) {
      tableHTML += ' Header ' + (i + 1) + ' |';
    }
    tableHTML += '\n|';
    for (let i = 0; i < cols; i++) {
      tableHTML += ' --- |';
    }
    tableHTML += '\n';
    for (let i = 0; i < rows - 1; i++) {
      tableHTML += '|';
      for (let j = 0; j < cols; j++) {
        tableHTML += ' Cell ' + (i + 1) + ',' + (j + 1) + ' |';
      }
      tableHTML += '\n';
    }
    tableHTML += '\n\n';
    
    const contentElement = contentRef.current;
    if (contentElement) {
      const start = contentElement.selectionStart;
      const end = contentElement.selectionEnd;
      const text = content;
      
      const newText = text.slice(0, start) + tableHTML + text.slice(end);
      setContent(newText);
      setShowTableEditor(false);
      setShowCommands(false);
      
      // Set cursor position
      setTimeout(() => {
        contentElement.focus();
        contentElement.setSelectionRange(start + tableHTML.length, start + tableHTML.length);
      }, 0);
    }
  };

  // Handle keyboard shortcuts
  const handleKeyDown = (e) => {
    if (e.key === '/' && contentRef.current === document.activeElement) {
      e.preventDefault();
      setShowCommands(true);
    }
    
    if (e.key === 'Escape') {
      setShowCommands(false);
      setShowEmojiPicker(false);
      setShowImageUpload(false);
      setShowTableEditor(false);
    }
    
    // Cmd/Ctrl + S for save
    if ((e.metaKey || e.ctrlKey) && e.key === 's') {
      e.preventDefault();
      handleSave();
    }
    
    // Cmd/Ctrl + Enter for publish
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handlePublish();
    }
    
    // Cmd/Ctrl + K for commands
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      setShowCommands(true);
    }
    
    // Keyboard shortcuts for commands
    if ((e.metaKey || e.ctrlKey) && e.altKey) {
      e.preventDefault();
      switch (e.key) {
        case '1': handleCommandSelect('h1'); break;
        case '2': handleCommandSelect('h2'); break;
        case '3': handleCommandSelect('h3'); break;
        case '0': handleCommandSelect('paragraph'); break;
        case 'c': handleCommandSelect('code-block'); break;
        case 't': handleCommandSelect('table'); break;
        case 'q': handleCommandSelect('quote'); break;
        case 'd': handleCommandSelect('divider'); break;
        case 'o': handleCommandSelect('callout'); break;
        case 'i': handleCommandSelect('image'); break;
        case 'g': handleCommandSelect('gallery'); break;
        case 'v': handleCommandSelect('video'); break;
        case 'a': handleCommandSelect('audio'); break;
        case 'e': handleCommandSelect('emoji'); break;
        case 'm': handleCommandSelect('mention'); break;
        case 'l': handleCommandSelect('link'); break;
        case 's': handleCommandSelect('spoiler'); break;
        case 'b': handleCommandSelect('embed'); break;
        case 'y': handleCommandSelect('youtube'); break;
        default: break;
      }
    }
    
    // Shift shortcuts
    if ((e.metaKey || e.ctrlKey) && e.shiftKey) {
      e.preventDefault();
      switch (e.key) {
        case '7': handleCommandSelect('numbered-list'); break;
        case '8': handleCommandSelect('bullet-list'); break;
        case '9': handleCommandSelect('check-list'); break;
        default: break;
      }
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave({
        title,
        subtitle,
        content,
        postType,
        customSlug: customSlugEnabled ? customSlug : '',
        isDraft: true
      });
    }
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handlePublish = () => {
    if (onPublish) {
      onPublish({
        title,
        subtitle,
        content,
        postType,
        customSlug: customSlugEnabled ? customSlug : '',
        isDraft: false
      });
    }
  };

  const commandCategories = [
    {
      name: 'Basic blocks',
      commands: [
        { id: 'h1', label: 'H1 Heading 1', shortcut: '⌘-ALT-1', description: 'Top-level heading', icon: 'H1' },
        { id: 'h2', label: 'H2 Heading 2', shortcut: '⌘-ALT-2', description: 'Key section heading', icon: 'H2' },
        { id: 'h3', label: 'H3 Heading 3', shortcut: '⌘-ALT-3', description: 'Subsection and group heading', icon: 'H3' },
        { id: 'numbered-list', label: 'Numbered List', shortcut: '⌘-SHIFT-7', description: 'List with ordered items', icon: '123' },
        { id: 'bullet-list', label: 'Bullet List', shortcut: '⌘-SHIFT-8', description: 'List with unordered items', icon: '•' },
        { id: 'check-list', label: 'Check List', shortcut: '⌘-SHIFT-9', description: 'List with checkboxes', icon: '☑' },
        { id: 'paragraph', label: 'T Paragraph', shortcut: '⌘-ALT-0', description: 'The body of your document', icon: 'T' },
        { id: 'code-block', label: 'Code Block', shortcut: '⌘-ALT-C', description: 'Code block with syntax highlighting', icon: '</>' }
      ]
    },
    {
      name: 'Advanced',
      commands: [
        { id: 'table', label: 'Table', shortcut: '⌘-ALT-T', description: 'Table with editable cells', icon: '⊞' },
        { id: 'quote', label: 'Quote', shortcut: '⌘-ALT-Q', description: 'Block quote', icon: '"' },
        { id: 'divider', label: 'Divider', shortcut: '⌘-ALT-D', description: 'Horizontal divider line', icon: '—' },
        { id: 'callout', label: 'Callout', shortcut: '⌘-ALT-O', description: 'Highlighted callout box', icon: '💡' }
      ]
    },
    {
      name: 'Media',
      commands: [
        { id: 'image', label: 'Image', shortcut: '⌘-ALT-I', description: 'Resizable image with caption', icon: '🖼️' },
        { id: 'gallery', label: 'Gallery', shortcut: '⌘-ALT-G', description: 'Image gallery', icon: '🖼️🖼️' },
        { id: 'video', label: 'Video', shortcut: '⌘-ALT-V', description: 'Video player', icon: '▶️' },
        { id: 'audio', label: 'Audio', shortcut: '⌘-ALT-A', description: 'Audio player', icon: '🎵' }
      ]
    },
    {
      name: 'Others',
      commands: [
        { id: 'emoji', label: 'Emoji', shortcut: '⌘-ALT-E', description: 'Search for and insert an emoji', icon: '😊' },
        { id: 'mention', label: 'Mention', shortcut: '⌘-ALT-M', description: 'Mention a user', icon: '@' },
        { id: 'link', label: 'Link', shortcut: '⌘-ALT-L', description: 'Insert a link', icon: '🔗' },
        { id: 'spoiler', label: 'Spoiler', shortcut: '⌘-ALT-S', description: 'Hide spoiler content', icon: '⚠️' }
      ]
    },
    {
      name: 'Media embeds',
      commands: [
        { id: 'embed', label: 'Embed Media & Posts', shortcut: '⌘-ALT-B', description: 'Embed external content', icon: '🌐' },
        { id: 'youtube', label: 'YouTube Video', shortcut: '⌘-ALT-Y', description: 'Embed YouTube video', icon: '📺' },
        { id: 'twitter', label: 'Twitter Tweet', shortcut: '⌘-ALT-TW', description: 'Embed Twitter tweet', icon: '🐦' },
        { id: 'instagram', label: 'Instagram Post', shortcut: '⌘-ALT-IG', description: 'Embed Instagram post', icon: '📷' },
        { id: 'tiktok', label: 'TikTok Video', shortcut: '⌘-ALT-TK', description: 'Embed TikTok video', icon: '🎵' }
      ]
    }
  ];

  return (
    <div className="fixed inset-0 bg-slate-50 z-50 flex">
      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              {isSaved ? (
                <>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600 font-medium">Saved to drafts</span>
                </>
              ) : (
                <span className="text-sm text-slate-500">Draft</span>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPreviewMode(!previewMode)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                previewMode 
                  ? 'bg-blue-600 text-white' 
                  : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {previewMode ? 'Edit' : 'Preview'}
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Save as draft
            </button>
            <button
              onClick={handlePublish}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Publish Now
            </button>
          </div>
        </div>

        {/* Editor Content */}
        <div className="flex-1 p-6 max-w-4xl mx-auto w-full">
          <div className="space-y-6">
            {/* Title Input */}
            <div>
              {previewMode ? (
                <h1 className="text-4xl font-bold text-slate-900">{title || 'Untitled'}</h1>
              ) : (
                <input
                  ref={titleRef}
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Title"
                  className="w-full text-4xl font-bold text-slate-900 placeholder-slate-400 border-none outline-none bg-transparent resize-none"
                  onKeyDown={handleKeyDown}
                />
              )}
            </div>

            {/* Subtitle Input */}
            <div>
              {previewMode ? (
                <p className="text-xl text-slate-600">{subtitle}</p>
              ) : (
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Subtitle"
                  className="w-full text-xl text-slate-600 placeholder-slate-400 border-none outline-none bg-transparent resize-none"
                  onKeyDown={handleKeyDown}
                />
              )}
            </div>

            {/* Content Editor/Preview */}
            <div className="relative">
              {previewMode ? (
                <div className="min-h-[400px] text-slate-800 text-lg leading-relaxed">
                  <ContentRenderer content={content} />
                </div>
              ) : (
                <>
                  <textarea
                    ref={contentRef}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Start writing your post... Type '/' for commands or Cmd+K for quick actions"
                    className="w-full min-h-[400px] text-slate-800 placeholder-slate-400 border-none outline-none bg-transparent resize-none text-lg leading-relaxed"
                    onKeyDown={handleKeyDown}
                    onFocus={() => setShowCommands(false)}
                  />
                  
                  {/* Keyboard Shortcuts Hint */}
                  <div className="absolute bottom-4 right-4 text-xs text-slate-400 bg-white/80 backdrop-blur-sm px-2 py-1 rounded">
                    Press '/' for commands • Cmd+K for quick actions
                  </div>
                  
                  {/* Commands Dropdown */}
                  {showCommands && (
                    <div
                      ref={commandsRef}
                      className="absolute top-0 left-0 bg-white border border-slate-200 rounded-lg shadow-lg z-10 w-96 max-h-96 overflow-hidden"
                    >
                      {/* Search Bar */}
                      <div className="p-3 border-b border-slate-100">
                        <input
                          type="text"
                          placeholder="Search commands..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          autoFocus
                        />
                      </div>
                      
                      {/* Categories and Commands */}
                      <div className="max-h-80 overflow-y-auto">
                        {commandCategories.map((category) => {
                          const filteredCommands = category.commands.filter(command =>
                            command.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            command.description.toLowerCase().includes(searchQuery.toLowerCase())
                          );
                          
                          if (filteredCommands.length === 0) return null;
                          
                          return (
                            <div key={category.name}>
                              <div className="px-3 py-2 bg-slate-50 border-b border-slate-100">
                                <h3 className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                                  {category.name}
                                </h3>
                              </div>
                              
                              <div className="p-1">
                                {filteredCommands.map((command) => (
                                  <button
                                    key={command.id}
                                    onClick={() => handleCommandSelect(command.id)}
                                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors group flex items-center gap-3"
                                  >
                                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 text-sm font-medium">
                                      {command.icon}
                                    </div>
                                    <div className="flex-1">
                                      <div className="font-medium text-slate-900">{command.label}</div>
                                      <div className="text-sm text-slate-500">{command.description}</div>
                                    </div>
                                    <div className="text-xs text-slate-400 font-mono">
                                      {command.shortcut}
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Post Settings Sidebar */}
      <div className="w-80 bg-white border-l border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Post settings</h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="text-sm text-slate-600 mt-1">Customize your post preferences.</p>
        </div>

        <div className="flex-1 p-6 space-y-6">
          {/* Post Type */}
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-3">Post type</label>
            <div className="space-y-2">
              <label className="flex items-center p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                <input
                  type="radio"
                  name="postType"
                  value="free"
                  checked={postType === 'free'}
                  onChange={(e) => setPostType(e.target.value)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                  postType === 'free' 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-slate-300'
                }`}>
                  {postType === 'free' && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-slate-900">Free</span>
                </div>
              </label>
              
              <label className="flex items-center p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                <input
                  type="radio"
                  name="postType"
                  value="premium"
                  checked={postType === 'premium'}
                  onChange={(e) => setPostType(e.target.value)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                  postType === 'premium' 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-slate-300'
                }`}>
                  {postType === 'premium' && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                  </svg>
                  <span className="text-slate-900">Premium</span>
                </div>
              </label>
            </div>
          </div>

          {/* Custom Slug */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-slate-900">Custom slug</label>
              <button
                onClick={() => setCustomSlugEnabled(!customSlugEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  customSlugEnabled ? 'bg-blue-600' : 'bg-slate-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    customSlugEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            
            {customSlugEnabled && (
              <div className="space-y-2">
                <input
                  type="text"
                  value={customSlug}
                  onChange={(e) => setCustomSlug(e.target.value)}
                  placeholder="Type custom slug here"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-slate-500">
                  Spaces will be replaced with "-" and converted to lowercase.
                </p>
              </div>
            )}
          </div>

          {/* Post URL Preview */}
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-2">Post URL preview</label>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-sm text-slate-600">
                https://buletin.co/{customSlug || 'your-slug-here'}/
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Emoji Picker Modal */}
      {showEmojiPicker && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-96 max-h-96 overflow-hidden">
            <div className="p-4 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Choose an emoji</h3>
                <button
                  onClick={() => setShowEmojiPicker(false)}
                  className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="p-4 max-h-80 overflow-y-auto">
              {Object.entries(emojiCategories).map(([category, emojis]) => (
                <div key={category} className="mb-4">
                  <h4 className="text-sm font-semibold text-slate-600 mb-2">{category}</h4>
                  <div className="grid grid-cols-8 gap-1">
                    {emojis.map((emoji, index) => (
                      <button
                        key={index}
                        onClick={() => handleEmojiSelect(emoji)}
                        className="w-8 h-8 text-lg hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-center"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {/* Image Upload Modal */}
      {showImageUpload && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-96">
            <div className="p-4 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Upload Image</h3>
                <button
                  onClick={() => setShowImageUpload(false)}
                  className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                <svg className="w-12 h-12 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-slate-600 mb-4">Drop an image here or click to browse</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Choose File
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Table Editor Modal */}
      {showTableEditor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-96">
            <div className="p-4 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Create Table</h3>
                <button
                  onClick={() => setShowTableEditor(false)}
                  className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Rows</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={tableConfig.rows}
                    onChange={(e) => setTableConfig(prev => ({ ...prev, rows: parseInt(e.target.value) || 1 }))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Columns</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={tableConfig.cols}
                    onChange={(e) => setTableConfig(prev => ({ ...prev, cols: parseInt(e.target.value) || 1 }))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    onClick={() => setShowTableEditor(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={generateTable}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Create Table
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostEditor;
