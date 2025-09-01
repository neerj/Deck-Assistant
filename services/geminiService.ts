import { GoogleGenAI, Type } from "@google/genai";
import type { Deck, Slide, DeckPlan, SlideTemplate } from '../types';
import { getUniqueId } from "../lib/utils";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const elementStyleSchema = {
    type: Type.OBJECT,
    properties: {
        top: { type: Type.NUMBER, description: "Vertical position from the top as a percentage (0-100). Required." },
        left: { type: Type.NUMBER, description: "Horizontal position from the left as a percentage (0-100). Required." },
        width: { type: Type.NUMBER, description: "Width of the element as a percentage (0-100). Required." },
        height: { type: Type.NUMBER, description: "Height of the element as a percentage (0-100). Required." },
        color: { type: Type.STRING, description: "Text color hex code (e.g., '#000000')." },
        backgroundColor: { type: Type.STRING, description: "Background color hex code (e.g., '#FFFFFF')." },
        fontSize: { type: Type.INTEGER, description: "Font size in pixels (e.g., 48 for a title, 18 for body)." },
        fontWeight: { type: Type.STRING, enum: ['normal', 'bold'], description: "Font weight." },
        textAlign: { type: Type.STRING, enum: ['left', 'center', 'right'], description: "Text alignment." },
        fontStyle: { type: Type.STRING, enum: ['normal', 'italic'], description: "Font style." },
        textDecoration: { type: Type.STRING, enum: ['none', 'underline'], description: "Text decoration." },
        fontFamily: { type: Type.STRING, description: "Font family name (e.g., 'Inter', 'Poppins')." },
    },
    required: ["top", "left", "width", "height"]
};

const slideElementSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING, description: "A unique identifier for the element, e.g., 'title_1'." },
        type: { type: Type.STRING, enum: ['text', 'shape'], description: "The type of the element." },
        content: { type: Type.STRING, description: "Text content for the element. Can be a title or a bullet point. Not used for shapes." },
        shapeType: { type: Type.STRING, enum: ['rectangle', 'ellipse', 'triangle'], description: "The type of shape. Only for 'shape' elements." },
        style: elementStyleSchema
    },
    required: ["id", "type", "style"]
};

const slideSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING, description: "A unique identifier for the slide." },
        backgroundColor: { type: Type.STRING, description: "Background color hex code for the slide (e.g., '#FFFFFF')." },
        elements: {
            type: Type.ARRAY,
            description: "An array of element objects on the slide.",
            items: slideElementSchema
        }
    },
    required: ["id", "elements", "backgroundColor"]
};


const deckSchema = {
    type: Type.OBJECT,
    properties: {
        slides: {
            type: Type.ARRAY,
            description: "An array of 5 to 7 slide objects for the presentation.",
            items: slideSchema
        },
        action: {
            type: Type.OBJECT,
            nullable: true,
            description: "An optional action for the UI to perform, like opening a template selector.",
            properties: {
                type: { type: Type.STRING, enum: ['SHOW_TEMPLATE_SELECTOR', 'ADD_SLIDE', 'PROMPT_FOR_LAYOUT_CHOICE'], description: "The type of action to perform." },
                targetSlideIndex: { type: Type.INTEGER, description: "The index of the slide the action applies to (e.g., for 'SHOW_TEMPLATE_SELECTOR')." },
                topic: { type: Type.STRING, description: "The topic of the new slide to be created. Used with 'PROMPT_FOR_LAYOUT_CHOICE'." }
            }
        },
        responseMessage: {
            type: Type.STRING,
            nullable: true,
            description: "A brief, friendly message to the user explaining what was changed. For example, 'I've updated the text and switched to a two-column layout to better show the comparison.' or 'Done! I've updated the title color.'"
        }
    },
    required: ["slides"]
};

const deckPlanSchema = {
    type: Type.OBJECT,
    properties: {
        type: {
            type: Type.STRING,
            enum: ['deck', 'slide'],
            description: "Analyze the user's request. If they are asking for a full presentation, set this to 'deck'. If they seem to be asking for a single slide, set this to 'slide'."
        },
        title: {
            type: Type.STRING,
            description: "A concise, engaging title for the overall presentation or slide."
        },
        outline: {
            type: Type.ARRAY,
            description: "A bulleted list of topics for each slide. For a 'deck', this should be 4-7 topics. For a 'slide', this should contain just one topic: the slide's main content.",
            items: {
                type: Type.STRING
            }
        }
    },
    required: ["type", "title", "outline"]
};

const parseAndValidateSlide = (jsonText: string): Slide => {
    const parsedSlide = JSON.parse(jsonText);
    if (!parsedSlide.elements) {
        throw new Error("The AI returned an invalid slide structure (missing elements).");
    }
    // Ensure slide and elements have IDs, even if the AI removes them.
    parsedSlide.id = parsedSlide.id || getUniqueId();
    parsedSlide.backgroundColor = parsedSlide.backgroundColor || '#FFFFFF';
    parsedSlide.elements.forEach((el: any) => {
        el.id = el.id || getUniqueId();
    });
    return parsedSlide as Slide;
}

const parseAndValidateDeck = (jsonText: string): Deck => {
    const parsedDeck = JSON.parse(jsonText);
    if (!parsedDeck.slides) {
        throw new Error("The AI returned an invalid deck structure (missing slides).");
    }
    // Ensure every element has a unique ID and slides have a background color
    parsedDeck.slides.forEach((slide: any, slideIndex: number) => {
        slide.id = slide.id || getUniqueId();
        if (!slide.elements) slide.elements = [];
        slide.backgroundColor = slide.backgroundColor || '#FFFFFF';
        slide.elements.forEach((el: any) => {
            el.id = el.id || getUniqueId();
        });
    });
    return parsedDeck as Deck;
}

export const planDeck = async (prompt: string, existingPlan?: DeckPlan, refinementPrompt?: string): Promise<DeckPlan> => {
    let contents = `A user wants to create a presentation. Please analyze their request and propose a plan.`;
    if (existingPlan && refinementPrompt) {
        contents = `The user has provided feedback on a presentation plan. Please update the plan based on their new request.
        
        Original Prompt: "${existingPlan.userPrompt}"
        Previous Plan:
        - Title: ${existingPlan.title}
        - Outline: ${existingPlan.outline.join(', ')}
        
        User's Refinement Request: "${refinementPrompt}"
        
        Generate an updated plan based on the refinement.`;
    } else {
        contents = `A user wants to create a presentation. Their request is: "${prompt}".
        
        Based on this, please propose a plan. Determine if they want a full 'deck' or a single 'slide'. Create a title and a list of topics for the outline.`;
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: contents,
            config: {
                systemInstruction: "You are a presentation planning assistant. Your job is to analyze a user's request and create a structured outline for a presentation. Return the plan in the specified JSON format.",
                responseMimeType: "application/json",
                responseSchema: deckPlanSchema,
            },
        });
        
        const plan = JSON.parse(response.text.trim());
        plan.userPrompt = prompt; // Persist the original prompt
        return plan as DeckPlan;

    } catch (error) {
        console.error("Error planning deck:", error);
        throw new Error("I had trouble understanding that request. Could you please rephrase it?");
    }
};

export const generateDeck = async (prompt: string, plan?: DeckPlan): Promise<Deck> => {
    let contents;
    if (plan) {
         contents = `Generate a professional presentation deck based on the following plan.
        
        Original topic: "${prompt}"
        Title: "${plan.title}"
        Slide Outline:
        ${plan.outline.map((item, index) => `${index + 1}. ${item}`).join('\n')}
        
        Follow the outline strictly to create each slide with appropriate titles and content.`;
    } else {
        contents = `Generate a professional presentation deck based on the following topic: "${prompt}". The presentation should have a clear structure with an introduction, main points, and a conclusion. Each slide must contain positioned text elements as defined in the schema.`;
    }
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: contents,
            config: {
                systemInstruction: "You are an expert presentation creator. Generate a structured, engaging, and informative slide deck based on the user's prompt and provided plan. Follow the provided JSON schema exactly to structure your response. For each slide, create positioned text elements for titles and content. Title slides should have one large, centered text element. Content slides should have a title element at the top and multiple body text elements below it for bullet points. Default slide background should be white ('#FFFFFF').",
                responseMimeType: "application/json",
                responseSchema: deckSchema,
            },
        });

        return parseAndValidateDeck(response.text.trim());

    } catch (error) {
        console.error("Error generating deck:", error);
        throw new Error("Failed to generate the presentation deck from AI. Please try a different prompt.");
    }
};

export const refineDeck = async (prompt: string, currentDeck: Deck, currentSlideIndex: number, templates: SlideTemplate[]): Promise<Deck> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `The user is currently viewing slide ${currentSlideIndex + 1} (index ${currentSlideIndex}).

User Command: "${prompt}"

Here is the current presentation deck JSON:
\`\`\`json
${JSON.stringify({slides: currentDeck.slides})}
\`\`\`

Here is a list of available slide layouts (templates) you can use if you determine a layout change is necessary. Each has a name, description, and an 'elements' array defining its structure.
\`\`\`json
${JSON.stringify(templates.map(t => ({ name: t.name, description: t.description, elements: t.elements })), null, 2)}
\`\`\``,
            config: {
                systemInstruction: `You are an AI presentation editor. The user will provide a command, their currently viewed slide index, and the current deck's JSON. Your task is to apply the changes and return the *entire*, updated deck as a single, valid JSON object conforming to the schema. You must also provide a brief, friendly 'responseMessage' explaining the changes you made.

RULES:
1.  **Direct Manipulation**: For requests to change content, style, or position (e.g., "make the title red," "change the text on slide 2," "delete the second slide"), you MUST directly modify the JSON 'slides' array.
2.  **Intelligent Layout Changes**: When the user asks to modify content, first analyze if the *nature* of the new content suggests a different layout would be better. For example, if a user adds comparative data (e.g., 'compare this to Q2') to a simple list, you should switch to a 'Two Columns' layout. To do this, replace the slide's entire 'elements' array with the elements from the new, more suitable template and then populate it with the combined old and new content.
3.  **UI Actions for Ambiguity**: For ambiguous requests that require user choice, use the 'action' field.
    - If the user wants to **add a new slide** with a specific topic (e.g., "add a slide about marketing"), do NOT create the slide. Instead, return an action: \`{ "action": { "type": "PROMPT_FOR_LAYOUT_CHOICE", "topic": "Marketing" } }\`.
    - If the user wants to **add a new slide** without specifying content (e.g., "add a new slide"), trigger the template selector: \`{ "action": { "type": "ADD_SLIDE" } }\`.
    - If the user wants to **change a slide's layout** (e.g., "change this slide's layout"), trigger the template selector for the *current* slide index: \`{ "action": { "type": "SHOW_TEMPLATE_SELECTOR", "targetSlideIndex": ${currentSlideIndex} } }\`.
4.  **Always Return the Full Deck & Message**: Your entire response must be the complete deck JSON object, including either the modified 'slides' array or the requested 'action', AND the 'responseMessage'. Do not add any explanatory text, markdown, or anything outside the JSON object.
5.  **Preserve IDs and Styles**: When modifying elements, preserve their existing 'id' fields. When adding new elements or slides, generate new, unique IDs. Preserve existing style properties like 'backgroundColor' on slides unless explicitly asked to change them.`,
                responseMimeType: "application/json",
                responseSchema: deckSchema,
            },
        });

        return parseAndValidateDeck(response.text.trim());
        
    } catch (error) {
        console.error("Error refining deck:", error);
        throw new Error("Failed to refine the presentation deck. The AI might have had trouble with the request.");
    }
}

export const reapplyTemplate = async (oldSlide: Slide, newTemplate: SlideTemplate): Promise<Slide> => {
    const newSlideBase = {
        ...oldSlide, // Keep old ID and background
        elements: newTemplate.elements.map(el => ({ ...el, id: getUniqueId() })) // Use new layout with fresh element IDs
    };

    const contents = `A user is changing the layout of their slide. Your task is to intelligently transfer the content from their old slide into the new layout they have chosen.

- Preserve the meaning and structure of the content.
- Map the old content (like titles and body text) to the appropriate elements in the new layout.
- Only modify the 'content' field of the text elements in the new slide structure.
- Do NOT change the 'id', 'type', 'shapeType', or 'style' properties of the new template's elements.
- Return the single, complete, and updated slide object in JSON format.

Here is the user's OLD slide containing their content:
\`\`\`json
${JSON.stringify(oldSlide, null, 2)}
\`\`\`

Here is the NEW slide object with the desired layout that you must populate:
\`\`\`json
${JSON.stringify(newSlideBase, null, 2)}
\`\`\`
`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: contents,
            config: {
                systemInstruction: "You are an AI assistant that intelligently transfers content from an old slide layout to a new one. You will be given the old slide and a new template structure. Your job is to populate the new structure with the old content and return the final, populated slide as a single JSON object.",
                responseMimeType: "application/json",
                responseSchema: slideSchema,
            },
        });

        return parseAndValidateSlide(response.text.trim());

    } catch (error) {
        console.error("Error reapplying template:", error);
        throw new Error("I had trouble moving your content to the new layout. Please try again.");
    }
};

export const generateSlideContentForTemplate = async (plan: DeckPlan, template: SlideTemplate): Promise<Slide> => {
    const baseSlide: Slide = {
        id: getUniqueId(),
        backgroundColor: '#FFFFFF',
        elements: template.elements.map(el => ({...el, id: getUniqueId() }))
    };

    const contents = `A user wants to create a single slide.
    
    User's request: "${plan.userPrompt}"
    Proposed slide title: "${plan.title}"
    Proposed slide content idea: "${plan.outline.join(', ')}"
    
    Please populate the 'elements' array in the following slide object with the requested content.
    - Only modify the 'content' field of text elements within the 'elements' array.
    - Do NOT change the 'id', 'type', 'shapeType', or 'style' properties of the elements.
    - Do NOT change the slide's top-level 'id' or 'backgroundColor'.
    - Return the single, complete, and updated slide object in JSON format that matches the provided schema.
    
    Slide object to populate:
    \`\`\`json
    ${JSON.stringify(baseSlide, null, 2)}
    \`\`\`
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: contents,
            config: {
                systemInstruction: "You are an AI assistant that populates slide templates with content. You will be given a user's request and a JSON object for a slide. Your job is to fill in the 'content' fields of the text elements based on the request and return the single, complete slide object. You must not alter the provided style or layout.",
                responseMimeType: "application/json",
                responseSchema: slideSchema,
            },
        });

        return parseAndValidateSlide(response.text.trim());

    } catch (error) {
        console.error("Error generating slide content:", error);
        throw new Error("Failed to generate the slide content from AI. Please try again.");
    }
};

export const generateSlideWithAutoLayout = async (plan: DeckPlan, templates: SlideTemplate[]): Promise<Slide> => {
    const slideId = getUniqueId();
    const contents = `A user wants to create a single slide. Their request is: "${plan.userPrompt}"

    Here is a list of available slide layouts (templates) you can use. Each has a name, description, and an 'elements' array defining its structure.
    \`\`\`json
    ${JSON.stringify(templates.map(t => ({ name: t.name, description: t.description, elements: t.elements })), null, 2)}
    \`\`\`

    Your task is to act as an expert presentation creator:
    1.  **Analyze & Select**: Analyze the user's request ("${plan.userPrompt}"). From the list of templates, choose the single best layout that fits the request. For example, a request to compare items fits a "Two Columns" layout. A request for a timeline fits a timeline layout.
    2.  **Research & Generate Content**: Use your general knowledge to research the topic and generate high-quality, relevant content for the slide. For example, if the user asks for a "college admission timeline," you should generate key milestones like "Research Colleges," "Take SAT/ACT," "Submit Applications," and "Receive Decisions."
    3.  **Populate**: Take the JSON structure of your chosen template and populate the 'content' fields of its text elements with the high-quality content you just generated. Make sure the most important information (like the title) is in the most prominent text box.
    
    Return a single, complete, valid JSON object for the populated slide.
    - The slide's top-level 'id' must be "${slideId}".
    - The slide's top-level 'backgroundColor' must be "#FFFFFF".
    - The structure of the returned object (especially the 'elements' array) must exactly match one of the templates provided.
    - You must only change the 'content' properties of text elements. Do not change styles, positions, or IDs within the template structure.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: contents,
            config: {
                systemInstruction: "You are an AI assistant that creates presentation slides. Your goal is to intelligently select the best layout from a provided list of templates and then populate it with high-quality, relevant content based on your own knowledge of the user's request. You must return only the final JSON object for the slide.",
                responseMimeType: "application/json",
                responseSchema: slideSchema,
            },
        });

        return parseAndValidateSlide(response.text.trim());

    } catch (error) {
        console.error("Error auto-generating slide:", error);
        throw new Error("I had trouble creating that slide for you automatically. Please try choosing a layout manually.");
    }
};