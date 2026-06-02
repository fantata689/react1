import Box from './components/box';
import Button from "./components/button";
import Input from "./components/input";
import Header from "./components/header";


function Practice2(){
    return (
        <main>
            <Header>
                <Button bg="blue" />
                <ul>
                    <li><a href="#">LINK1</a></li>
                    <li><a href="#">LINK2</a></li>
                    <li><a href="#">LINK3</a></li>
                </ul>
            </Header>

            <Input type="text" value="텍스트" />
            <Input type="number" value="100" readOnly />
            <Input type="password"  />

            <img src="#" alt="#"/>

            <Box />

            <Button bg="blue" />
            <Button bg="yellow" />
            <Button bg="red" />
            <Button />
        </main>
    );
}

export default Practice2;
