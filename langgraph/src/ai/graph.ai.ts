import { StateSchema, MessagesValue, ReducedValue, StateGraph, START, END } from "@langchain/langgraph";
import type { GraphNode } from "@langchain/langgraph";
import { HumanMessage } from "langchain";
import { z } from "zod";
import { mistralAIModel } from "./model.ai.js";
import { geminiModel } from "./model.ai.js";
import { cohereModel } from "./model.ai.js";
import { createAgent,providerStrategy } from "langchain";    // provider strategy is used to give structured outpur
const State = new StateSchema({
    messages: MessagesValue,             //default object in state to store user's and model's messages
    solution_1: new ReducedValue(z.string().default(""), {       // solution of 1st ai model
        reducer: (current, next) => {
            return next;
        }
    }),
    solution_2: new ReducedValue(z.string().default(""), {       // solution of 2nd ai model
        reducer: (current, next) => {
            return next;
        }
    }),
    judge_recommendation: new ReducedValue(z.object().default({   //judge for recommendaton
        solution_1_score: 0,
        solution_2_score: 0,
    }), {
            reducer: (current, next) => {
                return next;
            }
        }
    )

});


// console.log(state)=>
// {
//   messages: [
//     HumanMessage {
//       "id": "0682d528-52a9-4df1-b6e5-bcb4163f641c",
//       "content": "What is the capital of France?",
//       "additional_kwargs": {},
//       "response_metadata": {}
//     }
//   ]
// }

const solutionNode: GraphNode<typeof State> = async (state: typeof State) => {
    
    
    const [mistral_solution,cohere_solution] = await Promise.all([
        mistralAIModel.invoke(state.messages[0].text),
        cohereModel.invoke(state.messages[0].text)
    ])

    console.log(state)
    return {
       solution_1:mistral_solution.text,  // text is property here
       solution_2:cohere_solution.text
    };
};


const judgeNode: GraphNode<typeof State> = async (state:typeof State) => {

    console.log("invoking judge with state",state)
    
    const {solution_1,solution_2} = state;
    
    const judge= createAgent({
        model:geminiModel,
        tools: [],
        responseFormat: providerStrategy(z.object({
            solution_1_score: z.number().min(0).max(10),
            solution_2_score: z.number().min(0).max(10),
        })),
    })

        const judgeResponse = await judge.invoke({
            messages:[
                new HumanMessage(`You are a judge tasked with evaluating the quality of thwo solutions to a problem. The
        problem is:'${state.messages[0].text}'.
        The first solution is: '${solution_1}'.
        The second solution is: '${solution_2}'.Please provide a score between 0 and 10 for each solution,where 0 means the solution is completely incorrect or irrelevant, and 10 means the solution is perfect and fully addresses the problem.`)
    ]
    })

    const result = judgeResponse.structuredResponse;

    return {
        judge_recommendation: result
    }
}



const graph = new StateGraph(State)
    .addNode("solution", solutionNode)
    .addNode("judge",judgeNode)
    .addEdge(START, "solution")
    .addEdge("solution", "judge")
    .addEdge("judge",END)
    .compile();


// Start Node=> {
//     messages:{
//         human:What is the capital of france?
//     }
// }

export default async function (userMessage: string) {
    const result = await graph.invoke({
        messages: [
            new HumanMessage(userMessage)    //start/invoke the graph with human message
        ]
    });

    return result.messages;
}

// {
//   messages: [
//     HumanMessage {
//       "id": "f10d16fd-3e03-4cec-81da-bf4a70624156",
//       "content": "What is the capital of France?",
//       "additional_kwargs": {},
//       "response_metadata": {}
//     }
//   ],
//   solution_1: '',
//   solution_2: '',
//   judge_recommendation: { solution_1_score: 0, solution_2_score: 0 }
// }
// invoking judge with state {
//   messages: [
//     HumanMessage {
//       "id": "f10d16fd-3e03-4cec-81da-bf4a70624156",
//       "content": "What is the capital of France?",
//       "additional_kwargs": {},
//       "response_metadata": {}
//     }
//   ],
//   solution_1: 'The capital of France is **Paris**. It is one of the most famous and visited cities in the world, known for its rich history, culture, and landmarks like the **Eiffel Tower**, **Louvre Museum**, and **Notre-Dame Cathedral**.\n' +    
//     '\n' +
//     'Would you like more details about Paris or France? 😊',  
//   solution_2: "The capital of France is **Paris**. It is the country's largest city and main cultural, commercial, and administrative center. Paris is known for its iconic landmarks such as the Eiffel Tower, Notre-Dame Cathedral, and the Louvre Museum.",
//   judge_recommendation: { solution_1_score: 0, solution_2_score: 0 }
// }