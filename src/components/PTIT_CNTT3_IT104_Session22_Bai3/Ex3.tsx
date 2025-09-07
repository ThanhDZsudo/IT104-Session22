import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Ex3() {
    return (
        <div className='d-flex gap-2 justify-content-center'>
            <Card style={{ width: '18rem' }}>
                <Card.Img 
                    variant="top" 
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgh21l6habXfmSglpg7r2rlWRLKEF_H8spIA&s" 
                    style={{ height: '200px', objectFit: 'cover' }}
                />
                <Card.Body>
                    <Card.Title>Nước hoa Minh béo</Card.Title>
                    <Card.Text>
                        Pleasant fragrance, cool and refreshing scent, non-irritating and long lasting
                    </Card.Text>
                    <div className='d-flex gap-2 align-items-center justify-content-between'>
                        <Button variant="primary">Xem chi tiết</Button>
                        <Card.Text>
                            300.000đ
                        </Card.Text>
                    </div>
                </Card.Body>
            </Card>
            <Card style={{ width: '18rem' }}>
                <Card.Img 
                    variant="top" 
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9uf9vr7bl-JXjSNx247VzcHnADoMPd01gkg&s" 
                    style={{ height: '200px', objectFit: 'cover' }}
                />
                <Card.Body>
                    <Card.Title>Nước súc miệng Minh béo</Card.Title>
                    <Card.Text>
                        Spray to freshen your breath and don't worry about meeting your lover and having bad breath
                    </Card.Text>
                    <div className='d-flex gap-2 align-items-center justify-content-between'>
                        <Button variant="primary">Xem chi tiết</Button>
                        <Card.Text>
                            300.000đ
                        </Card.Text>
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
}

export default Ex3;