// src/App.js
import React, { useRef, useState, useEffect } from "react";
import constants from '../../../helpers/Constants'
import { TreeViewComponent } from '@syncfusion/ej2-react-navigations';
import { csvToHierarchicalObject } from "../../../helpers/utilFunctions";
import './TreeNode.css'

// TreeNode Component
const TreeNode = ({ onSelectionChange, checkedNodes }) => {
    const treeView = useRef(null);
    const [selectedNodes, setSelectedNodes] = useState(checkedNodes || []);
    const hierarchicalData = csvToHierarchicalObject(constants.ographHierarchyCsV);

    useEffect(() => {
        console.log("checkedNodes updated:", checkedNodes);
        setSelectedNodes(checkedNodes || []);
    }, [checkedNodes]);

    const nodeChecked = (args) => {
        console.log("Node checked event:", args);
        // let updatedNodes = [...selectedNodes];

        // if (Array.isArray(args.data)) {
        //     args.data.forEach(node => {
        //         if (node.isChecked) {
        //             if (!updatedNodes.includes(node.id)) {
        //                 updatedNodes.push(node.id);
        //             }
        //         } else {
        //             updatedNodes = updatedNodes.filter(id => id !== node.id);
        //         }
        //     });
        // } else {
        //     if (args.isChecked) {
        //         if (!updatedNodes.includes(args.nodeData.id)) {
        //             updatedNodes.push(args.nodeData.id);
        //         }
        //     } else {
        //         updatedNodes = updatedNodes.filter(id => id !== args.nodeData.id);
        //     }
        // }
        const treeViewComponent = treeView.current
        let updatedNodes = treeViewComponent.getAllCheckedNodes()

        console.log("Updated nodes:", updatedNodes);
        setSelectedNodes(updatedNodes);
        onSelectionChange(updatedNodes);
    }

    const nodeClicked = (args) => {
        console.log("Node clicked:", args);
    }

    const fields = {
        dataSource: hierarchicalData,
        id: 'id',
        text: 'name',
        child: 'subChild',
    };

    return (
        <TreeViewComponent 
            ref={treeView} 
            fields={fields} 
            showCheckBox={true}
            // nodeChecked={nodeChecked}
            nodeClicked={nodeChecked}
            // checkedNodes={selectedNodes}
        />  
    );
};

export default TreeNode;
