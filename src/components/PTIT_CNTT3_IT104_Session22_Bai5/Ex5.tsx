import React from 'react'
import Alert from 'react-bootstrap/Alert';

function Ex5() {
    return (
        <div>
            {[
                'success'
            ].map((variant) => (
                <Alert key={variant} variant={variant} className='d-flex justify-content-between'>
                    <div>Thêm tài khoản thành công.</div>
                    <div>X</div>
                </Alert>
            ))}
            {[
                'danger'
            ].map((variant) => (
                <Alert key={variant} variant={variant} className='d-flex justify-content-between'>
                    <div>Thêm tài khoản thành công.</div>
                    <div>X</div>
                </Alert>
            ))}
            {[
                'warning'
            ].map((variant) => (
                <Alert key={variant} variant={variant} className='d-flex justify-content-between'>
                    <div>Thêm tài khoản Không được để trống.</div>
                    <div>X</div>
                </Alert>
            ))}

        </div>
    )
}

export default Ex5
